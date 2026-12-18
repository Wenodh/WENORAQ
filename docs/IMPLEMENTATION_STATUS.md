# WENORAQ — Implementation Status

**Last updated:** 13 December 2026

This file distinguishes implemented code from confirmed product requirements and future plans.

## Platform foundation — in progress

- [x] Create a dedicated NestJS API workspace alongside the existing Next.js application.
- [x] Add Prisma/PostgreSQL client lifecycle and a database-aware health endpoint.
- [x] Add the initial tenant-scoped Prisma schema.
- [x] Add a versioned initial PostgreSQL migration and local Docker Compose database.
- [x] Validate both committed migrations apply successfully to PostgreSQL 17 in CI; the `psql` integration-test URL was separated from Prisma's schema-aware URL after an initial test-runner failure.
- [ ] Confirm the full database integration and concurrency suite passes in the latest CI run.
- [x] Add schema-level occupancy exclusion constraints and PostgreSQL regression tests for overlapping bed assignments.
- [ ] Confirm the occupancy and concurrent-allocation tests pass in CI.
- [ ] Add authentication, secure sessions, recovery and rate limits.
- [x] Add a reusable server-side tenant membership guard that validates the authenticated principal against active tenant membership.
- [ ] Implement email/password authentication and secure sessions so verified principals can be attached to requests.
- [ ] Add brand/property scope assignments, roles and permissions before exposing tenant data.
- [ ] Add transaction-local PostgreSQL tenant context, RLS policies and a least-privilege application role.
- [ ] Add cross-tenant isolation tests before any tenant-owned endpoints are exposed.

## Tenant onboarding API follow-up

- [x] Add authenticated tenant creation with atomic tenant, active membership and audit-log writes.
- [x] Add active tenant membership listing, filtered by active user, membership and tenant status.
- [ ] Complete runtime verification against the configured Supabase/PostgreSQL environment.

## Non-negotiable implementation rules

- Do not expose tenant-owned data until authentication, tenant membership and server-side authorization exist.
- Never trust tenant, brand, property, role or actor identifiers from the browser as proof of access.
- Prevent overlapping bed assignments transactionally and with PostgreSQL constraints where possible.
- Store INR amounts as integer paise.
- Keep global resident identity and resident-authorised cross-business references behind a separate disclosure boundary.
- Never create a global searchable resident blacklist.
- Add module tables incrementally after validating workflows; do not create the entire conceptual data model in one migration.
- No paid APIs, packages, hosted services or billable infrastructure.

## Delivery sequence

1. Complete database migration validation and occupancy integrity constraints.
2. Authentication and secure sessions; then tenant context, scoped RBAC and RLS enforcement.
3. Tenant/brand/property management.
4. Room/bed inventory and occupancy assignment.
5. Resident lifecycle and onboarding.
6. Finance and immutable allocation records.
7. Operational modules.
8. Resident portal, white-label and Android.
