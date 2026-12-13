-- PostgreSQL integration tests for bed-assignment temporal invariants.
-- Run after migrations with: psql "$PSQL_DATABASE_URL" -v ON_ERROR_STOP=1 -f prisma/tests/bed-assignment-overlap.sql
BEGIN;

INSERT INTO wenoraq.tenants (id, name, slug, created_at, updated_at)
VALUES ('ci-overlap-tenant', 'CI overlap tenant', 'ci-overlap-tenant', now(), now());
INSERT INTO wenoraq.brands (id, tenant_id, name, slug, created_at)
VALUES ('ci-overlap-brand', 'ci-overlap-tenant', 'CI brand', 'ci-overlap-brand', now());
INSERT INTO wenoraq.properties (id, tenant_id, brand_id, name, slug, created_at)
VALUES ('ci-overlap-property', 'ci-overlap-tenant', 'ci-overlap-brand', 'CI property', 'ci-overlap-property', now());
INSERT INTO wenoraq.buildings (id, tenant_id, property_id, name)
VALUES ('ci-overlap-building', 'ci-overlap-tenant', 'ci-overlap-property', 'CI building');
INSERT INTO wenoraq.floors (id, tenant_id, building_id, name)
VALUES ('ci-overlap-floor', 'ci-overlap-tenant', 'ci-overlap-building', 'Ground');
INSERT INTO wenoraq.rooms (id, tenant_id, floor_id, name)
VALUES ('ci-overlap-room', 'ci-overlap-tenant', 'ci-overlap-floor', '101');
INSERT INTO wenoraq.beds (id, tenant_id, room_id, code)
VALUES
  ('ci-overlap-bed-a', 'ci-overlap-tenant', 'ci-overlap-room', 'A'),
  ('ci-overlap-bed-b', 'ci-overlap-tenant', 'ci-overlap-room', 'B');
INSERT INTO wenoraq.resident_profiles (id, tenant_id, resident_code, legal_name, created_at, updated_at)
VALUES
  ('ci-overlap-resident-a', 'ci-overlap-tenant', 'CI-A', 'Resident A', now(), now()),
  ('ci-overlap-resident-b', 'ci-overlap-tenant', 'CI-B', 'Resident B', now(), now());
INSERT INTO wenoraq.resident_stays (id, tenant_id, resident_profile_id, property_id, created_at)
VALUES
  ('ci-overlap-stay-a', 'ci-overlap-tenant', 'ci-overlap-resident-a', 'ci-overlap-property', now()),
  ('ci-overlap-stay-b', 'ci-overlap-tenant', 'ci-overlap-resident-b', 'ci-overlap-property', now());

-- Initial booking and an adjacent booking on the same bed are both valid.
INSERT INTO wenoraq.bed_assignments (id, tenant_id, stay_id, bed_id, starts_at, ends_at)
VALUES ('ci-overlap-assignment-1', 'ci-overlap-tenant', 'ci-overlap-stay-a', 'ci-overlap-bed-a',
        '2026-01-01 10:00:00+00', '2026-01-01 12:00:00+00');
INSERT INTO wenoraq.bed_assignments (id, tenant_id, stay_id, bed_id, starts_at, ends_at)
VALUES ('ci-overlap-assignment-adjacent', 'ci-overlap-tenant', 'ci-overlap-stay-b', 'ci-overlap-bed-a',
        '2026-01-01 12:00:00+00', '2026-01-01 13:00:00+00');

DO $$
BEGIN
  -- Same bed, overlapping time: must fail with exclusion_violation.
  BEGIN
    INSERT INTO wenoraq.bed_assignments (id, tenant_id, stay_id, bed_id, starts_at, ends_at)
    VALUES ('ci-overlap-bed-conflict', 'ci-overlap-tenant', 'ci-overlap-stay-a', 'ci-overlap-bed-a',
            '2026-01-01 11:00:00+00', '2026-01-01 12:30:00+00');
    RAISE EXCEPTION 'Expected overlapping bed assignment to be rejected';
  EXCEPTION WHEN exclusion_violation THEN
    NULL;
  END;

  -- Same stay, different bed, overlapping time: must also fail.
  BEGIN
    INSERT INTO wenoraq.bed_assignments (id, tenant_id, stay_id, bed_id, starts_at, ends_at)
    VALUES ('ci-overlap-stay-conflict', 'ci-overlap-tenant', 'ci-overlap-stay-a', 'ci-overlap-bed-b',
            '2026-01-01 11:00:00+00', '2026-01-01 12:30:00+00');
    RAISE EXCEPTION 'Expected overlapping stay assignment to be rejected';
  EXCEPTION WHEN exclusion_violation THEN
    NULL;
  END;

  -- Zero-length and reversed periods must fail the CHECK constraint.
  BEGIN
    INSERT INTO wenoraq.bed_assignments (id, tenant_id, stay_id, bed_id, starts_at, ends_at)
    VALUES ('ci-overlap-invalid-period', 'ci-overlap-tenant', 'ci-overlap-stay-b', 'ci-overlap-bed-b',
            '2026-01-01 13:00:00+00', '2026-01-01 13:00:00+00');
    RAISE EXCEPTION 'Expected zero-length assignment to be rejected';
  EXCEPTION WHEN check_violation THEN
    NULL;
  END;
END $$;

ROLLBACK;
