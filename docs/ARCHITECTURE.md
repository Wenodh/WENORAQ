# WENORAQ — System Architecture

**Status:** Proposed; validate before implementation.

## Approach
Start with a modular monolith, not microservices.

| Layer | Direction |
|---|---|
| Web | Next.js + TypeScript |
| API | NestJS + TypeScript, introduced when operational APIs are needed |
| Database | PostgreSQL |
| ORM/migrations | Prisma |
| Mobile | React Native + Expo, one shared Android app |
| API contract | OpenAPI |
| Realtime | WebSocket gateway when workflows require it |
| Background work | Start simple; add a queue only when justified |
| Push | Evaluate FCM terms, limits and cost before adoption |

The current repository is only the Next.js landing page and documentation foundation.

## Logical modules
Identity/access; tenants/subscriptions; properties/spaces/inventory/assets; residents/occupancy; billing/payments; food/mess; communication/notifications; complaints/maintenance; cleaning/housekeeping; staff/tasks; visitors/parking; reporting/audit.

Keep domain boundaries explicit. Use application services and domain events rather than allowing modules to mutate each other's tables without rules.

## Multi-tenancy
Use a shared database and shared schema initially. Tenant-owned records must carry tenant scope directly or through a rigorously enforced parent relationship. Property-scoped records should also carry property scope.

Request flow:
1. Resolve hostname against trusted platform domains and verified domain registry.
2. Authenticate user.
3. Verify active tenant membership.
4. Resolve allowed property scope.
5. Authorise the requested action.
6. Execute tenant-scoped data access.
7. Record sensitive actions in audit history.

Never trust tenant ID, property ID, role or permissions supplied by the browser.

## Database isolation
Use PostgreSQL Row Level Security as defence in depth. Establish tenant context transaction-locally using trusted server-side code. Test pooled connections for context leakage. Use composite foreign keys or equivalent constraints to prevent cross-tenant relationships. Add negative integration tests for cross-tenant reads and writes. Background jobs and platform support tools must establish explicit tenant context.

## Identity and authorisation
Separate user identity, tenant membership, property assignment, roles and fine-grained permissions. A user may belong to multiple tenants in future. Example permissions: resident.read, resident.manage, inventory.assign_bed, billing.read, billing.record_payment, complaint.assign, staff.manage, tenant.branding.manage and subscription.manage.

## Entitlements vs configuration vs permissions
Keep three concepts independent:
- Subscription entitlement: what the plan permits.
- Tenant configuration: what the operator enables.
- User permission: what an individual may do.

All applicable checks must pass. Version entitlements and audit changes.

## Domain routing
Support platform domain (app.wenoraq.com), tenant subdomain (tenant.wenoraq.com) and customer domain (portal.example.com). Maintain a globally unique, normalised hostname registry. Verify custom domain control before activation. Domain mapping is routing, not a security boundary.

## Background processing
Use asynchronous jobs for reminders, scheduled cleaning, maintenance reminders, recurring billing, notification fan-out and reports. Jobs must be tenant-scoped, idempotent, retryable and observable. Core financial writes must not depend on successful email or push delivery.

## Observability
Plan structured logs with request/tenant correlation IDs, privacy filtering, health/readiness endpoints, queue failure metrics, audit events, backups and tested restore procedures.

## Portability and cost
Prefer open standards, portable PostgreSQL, self-hostable components, infrastructure-as-code and documented exports. Review provider limits, data location, retention and total cost before adoption. No paid API, hosting plan, billable integration or usage-billed feature without explicit review and approval.

## Free-only technology constraint
All technology choices must comply with [FREE_ONLY_POLICY.md](FREE_ONLY_POLICY.md). Only zero-cost software and services are permitted: no paid libraries, commercial SDKs, paid APIs, metered services, paid infrastructure, free trials that require later payment or hidden overage billing. Verify licences, transitive dependencies, hosted-service terms, quotas and charge triggers before adoption. Prefer self-hostable, portable components. If no safe and reliable zero-cost deployment option exists, document the limitation and do not silently substitute a paid service.

## Facilities and asset module
Represent facilities as spaces/services and equipment as assets. An asset can be located in a room, floor or shared facility, and can serve multiple rooms. Keep asset condition separate from operational status and maintenance-ticket status. Track asset movement, inspection, service, warranty, downtime and retirement events. The detailed catalogue is in [FACILITIES_EQUIPMENT.md](FACILITIES_EQUIPMENT.md).
