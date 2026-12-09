# WENORAQ — Implementation Status

**Last updated:** 10 December 2026

This file distinguishes implemented code from confirmed product requirements and future plans.

## Platform foundation — in progress

- [x] Create a dedicated NestJS API workspace alongside the existing Next.js application.
- [x] Add Prisma/PostgreSQL client lifecycle and a database-aware health endpoint.
- [ ] Add and validate the initial tenant-scoped Prisma schema and migration.
- [ ] Add authentication, secure sessions, recovery and rate limits.
- [ ] Add server-derived tenant context and authorization guards before exposing tenant data.
- [ ] Add cross-tenant isolation and concurrent bed-assignment tests.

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

1. Authentication, tenant context and RBAC.
2. Tenant/brand/property management.
3. Room/bed inventory and occupancy assignment.
4. Resident lifecycle and onboarding.
5. Finance and immutable allocation records.
6. Operational modules.
7. Resident portal, white-label and Android.
