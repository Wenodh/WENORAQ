#!/usr/bin/env bash
set -euo pipefail

: "${PSQL_DATABASE_URL:?PSQL_DATABASE_URL must be set}"

psql "$PSQL_DATABASE_URL" -v ON_ERROR_STOP=1 <<'SQL'
INSERT INTO wenoraq.tenants (id, name, slug, created_at, updated_at)
VALUES ('ci-concurrency-tenant', 'CI concurrency tenant', 'ci-concurrency-tenant', now(), now());
INSERT INTO wenoraq.brands (id, tenant_id, name, slug, created_at)
VALUES ('ci-concurrency-brand', 'ci-concurrency-tenant', 'CI brand', 'ci-concurrency-brand', now());
INSERT INTO wenoraq.properties (id, tenant_id, brand_id, name, slug, created_at)
VALUES ('ci-concurrency-property', 'ci-concurrency-tenant', 'ci-concurrency-brand', 'CI property', 'ci-concurrency-property', now());
INSERT INTO wenoraq.buildings (id, tenant_id, property_id, name)
VALUES ('ci-concurrency-building', 'ci-concurrency-tenant', 'ci-concurrency-property', 'CI building');
INSERT INTO wenoraq.floors (id, tenant_id, building_id, name)
VALUES ('ci-concurrency-floor', 'ci-concurrency-tenant', 'ci-concurrency-building', 'Ground');
INSERT INTO wenoraq.rooms (id, tenant_id, floor_id, name)
VALUES ('ci-concurrency-room', 'ci-concurrency-tenant', 'ci-concurrency-floor', '101');
INSERT INTO wenoraq.beds (id, tenant_id, room_id, code)
VALUES ('ci-concurrency-bed', 'ci-concurrency-tenant', 'ci-concurrency-room', 'A');
INSERT INTO wenoraq.resident_profiles (id, tenant_id, resident_code, legal_name, created_at, updated_at)
VALUES
  ('ci-concurrency-resident-a', 'ci-concurrency-tenant', 'CI-A', 'Resident A', now(), now()),
  ('ci-concurrency-resident-b', 'ci-concurrency-tenant', 'CI-B', 'Resident B', now(), now());
INSERT INTO wenoraq.resident_stays (id, tenant_id, resident_profile_id, property_id, created_at)
VALUES
  ('ci-concurrency-stay-a', 'ci-concurrency-tenant', 'ci-concurrency-resident-a', 'ci-concurrency-property', now()),
  ('ci-concurrency-stay-b', 'ci-concurrency-tenant', 'ci-concurrency-resident-b', 'ci-concurrency-property', now());
SQL

cleanup() {
  psql "$PSQL_DATABASE_URL" -v ON_ERROR_STOP=1 <<'SQL'
DELETE FROM wenoraq.bed_assignments WHERE tenant_id = 'ci-concurrency-tenant';
DELETE FROM wenoraq.resident_stays WHERE tenant_id = 'ci-concurrency-tenant';
DELETE FROM wenoraq.resident_profiles WHERE tenant_id = 'ci-concurrency-tenant';
DELETE FROM wenoraq.tenants WHERE id = 'ci-concurrency-tenant';
SQL
}
trap cleanup EXIT

# Launch both inserts independently. PostgreSQL's exclusion constraint must
# serialize the conflicting GiST checks so exactly one transaction can commit.
psql "$PSQL_DATABASE_URL" -v ON_ERROR_STOP=1 -c "
  INSERT INTO wenoraq.bed_assignments (id, tenant_id, stay_id, bed_id, starts_at, ends_at)
  VALUES ('ci-concurrency-assignment-a', 'ci-concurrency-tenant', 'ci-concurrency-stay-a',
          'ci-concurrency-bed', '2026-02-01 10:00:00+00', '2026-02-01 12:00:00+00');
" >/tmp/bed-assignment-a.log 2>&1 &
pid_a=$!

psql "$PSQL_DATABASE_URL" -v ON_ERROR_STOP=1 -c "
  INSERT INTO wenoraq.bed_assignments (id, tenant_id, stay_id, bed_id, starts_at, ends_at)
  VALUES ('ci-concurrency-assignment-b', 'ci-concurrency-tenant', 'ci-concurrency-stay-b',
          'ci-concurrency-bed', '2026-02-01 10:30:00+00', '2026-02-01 12:30:00+00');
" >/tmp/bed-assignment-b.log 2>&1 &
pid_b=$!

set +e
wait "$pid_a"
status_a=$?
wait "$pid_b"
status_b=$?
set -e

if [[ "$status_a" -eq 0 && "$status_b" -eq 0 ]]; then
  echo "Both conflicting concurrent assignments were accepted."
  cat /tmp/bed-assignment-a.log /tmp/bed-assignment-b.log
  exit 1
fi

if [[ "$status_a" -ne 0 && "$status_b" -ne 0 ]]; then
  echo "Both concurrent assignments failed; expected exactly one winner."
  cat /tmp/bed-assignment-a.log /tmp/bed-assignment-b.log
  exit 1
fi

if ! grep -q "bed_assignments_no_bed_overlap" /tmp/bed-assignment-a.log /tmp/bed-assignment-b.log; then
  echo "The losing insert did not fail on the expected bed overlap constraint."
  cat /tmp/bed-assignment-a.log /tmp/bed-assignment-b.log
  exit 1
fi

echo "Concurrent allocation test passed: exactly one overlapping assignment committed."
