-- Serialize competing bed/stay assignments before GiST exclusion checks.
-- The exclusion constraints remain the final integrity boundary; transaction-scoped
-- advisory locks make concurrent checks deterministic and avoid mutual GiST waits.
CREATE OR REPLACE FUNCTION wenoraq.lock_bed_assignment_resources()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = pg_catalog, wenoraq
AS $$
DECLARE
  resource_keys text[] := ARRAY[
    NEW.tenant_id || ':bed:' || NEW.bed_id,
    NEW.tenant_id || ':stay:' || NEW.stay_id
  ];
  lock_id bigint;
BEGIN
  -- An update may move an assignment between beds/stays. Lock both old and new
  -- resources in one globally sorted order to prevent lock-order deadlocks.
  IF TG_OP = 'UPDATE' THEN
    resource_keys := resource_keys || ARRAY[
      OLD.tenant_id || ':bed:' || OLD.bed_id,
      OLD.tenant_id || ':stay:' || OLD.stay_id
    ];
  END IF;

  FOR lock_id IN
    SELECT DISTINCT hashtextextended(resource_key, 0)
    FROM unnest(resource_keys) AS resources(resource_key)
    ORDER BY 1
  LOOP
    PERFORM pg_advisory_xact_lock(lock_id);
  END LOOP;

  RETURN NEW;
END;
$$;

CREATE TRIGGER bed_assignments_lock_conflict_resources
BEFORE INSERT OR UPDATE ON wenoraq.bed_assignments
FOR EACH ROW
EXECUTE FUNCTION wenoraq.lock_bed_assignment_resources();
