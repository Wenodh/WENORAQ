-- Enforce non-overlapping bed and stay assignments at the database boundary.
-- btree_gist provides GiST equality operator classes for text tenant/bed/stay IDs.
CREATE EXTENSION IF NOT EXISTS btree_gist WITH SCHEMA wenoraq;

SET search_path TO wenoraq;

ALTER TABLE "bed_assignments"
  ADD CONSTRAINT "bed_assignments_valid_period_check"
  CHECK ("ends_at" IS NULL OR "ends_at" > "starts_at");

-- Half-open [start, end) ranges allow a new resident to check in exactly
-- when the previous assignment ends. NULL end_at represents an open stay.
ALTER TABLE "bed_assignments"
  ADD CONSTRAINT "bed_assignments_no_bed_overlap"
  EXCLUDE USING gist (
    "tenant_id" WITH =,
    "bed_id" WITH =,
    tstzrange("starts_at", "ends_at", '[)') WITH &&
  );

-- A stay can have only one bed at a time, including during room transfers.
ALTER TABLE "bed_assignments"
  ADD CONSTRAINT "bed_assignments_no_stay_overlap"
  EXCLUDE USING gist (
    "tenant_id" WITH =,
    "stay_id" WITH =,
    tstzrange("starts_at", "ends_at", '[)') WITH &&
  );
