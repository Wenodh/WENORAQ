# WENORAQ — Sequential Delivery Plan

**Status:** Active execution plan  
**Product scope:** The complete WENORAQ accommodation operating system described in `PRD.md`, `ROADMAP.md`, `PRODUCT_DECISIONS.md`, `docs/decisions/` and `docs/modules/`.  
**Delivery rule:** Implement in dependency order, in small independently testable parts. Do not pause for product-owner confirmation unless a decision is explicitly deferred/open, a destructive or externally visible action is required, or a new paid/billable dependency would be needed.

This plan is an execution breakdown, not a change to product decisions. Confirmed requirements remain authoritative. Deferred pricing, billing capacity, trial rules, provider selection and other open decisions must remain configurable or postponed until explicitly decided.

## Engineering gates for every part

1. Inspect the relevant decision records, module specification, current schema and existing implementation before changing code.
2. Work on a focused branch/PR; never commit directly to `main`.
3. Add or update migrations, API contracts, authorization checks, UI states and tests together where applicable.
4. Run formatting/lint, type checks, unit tests, integration tests and production builds relevant to the changed work.
5. Add negative tests for authorization, cross-tenant access, invalid transitions, concurrency and data validation where relevant.
6. Update implementation status and module documentation; distinguish implemented from planned.
7. Do not merge a PR or mutate hosted production data automatically. Continue independent work only when the next slice can safely build on the branch/PR chain; never bypass a failed gate.
8. Preserve the zero-cost policy. No paid API, hosted service, usage-metered dependency or billable infrastructure without explicit policy change.
9. Never modify the existing Wenodh Academy schema or its tables. WENORAQ remains isolated in the `wenoraq` schema.

## Phase 0 — Stabilize the platform foundation

### 0.1 Database migration reliability
- Verify the merged initial migrations on clean PostgreSQL 17.
- Keep Prisma and native `psql` connection strings separate.
- Validate migration ordering, repeatability and drift detection.
- Document safe hosted-Supabase baseline procedure; prohibit destructive reset commands against hosted data.

### 0.2 Occupancy integrity
- Verify exclusion constraints for overlapping bed assignments and overlapping assignments for a stay.
- Make concurrency tests assert the invariant rather than a specific transaction's error ordering.
- Cover adjacent half-open intervals, open-ended intervals, invalid ranges, rollback and concurrent competing inserts.
- Add API-level transaction tests once allocation endpoints exist.

### 0.3 Tenant-context security foundation
- Keep tenant selection separate from authentication and authorization.
- Establish transaction-local tenant context and least-privilege database role design.
- Enable RLS only with complete policies and tests for every tenant-owned table.
- Prove owner/service-role bypass behavior is not mistaken for an RLS test.
- Add cross-tenant read/write, nested relation, export and guessed-ID tests.

**Exit gate:** clean database migrations and occupancy invariants pass CI; tenant boundary architecture is documented and tested before tenant-owned APIs are exposed.

## Phase 1 — Identity, access and operational MVP

### 1.1 Authentication integration — implemented
- Supabase Auth owns credentials, email verification, OAuth, access tokens and session lifecycle.
- Next.js browser/server clients, PKCE callback, session refresh, sign-in, sign-up and password recovery are implemented.
- NestJS verifies bearer tokens with Supabase Auth; WENORAQ internal identity mapping is in progress.
- Do not add a parallel password hash, token issuer or refresh-token store.

### 1.2 WENORAQ identity mapping — implemented in PR #10
- Link verified Supabase Auth subjects to unique internal WENORAQ users.
- Reject authenticated Auth users without an explicitly provisioned WENORAQ user.
- Reject suspended internal users before tenant authorization.
- Keep external Auth subject and internal user ID distinct in request context.

### 1.3 First-business onboarding — implemented in PR #11
- Create the internal user, business/tenant and active membership in one transaction.
- Record business creation in the tenant audit log.
- Expose authenticated onboarding status and show active memberships on the web dashboard.
- Do not infer or assign an unapproved owner role; D02/D03 scoped assignments and RBAC remain the next authorization slice.
- Multi-business creation, invitations and membership lifecycle remain separate work.
- Audit every privileged membership change.

### 1.5 Authorization and scoped RBAC
- [x] Add tenant-scoped roles, global permission keys, role-permission links and scoped user assignments.
- [x] Enforce assignment membership and tenant/brand/property consistency with database foreign keys and scope-shape constraints.
- [x] Add exact-scope permission evaluation with active account, membership, role, assignment and expiry checks.
- [x] Add permission-gated custom-role creation, permission replacement, scoped assignment, expiry handling, revocation and audit events.
- [x] Deny platform-only permissions in tenant role evaluation.
- [ ] Approve and seed the initial permission catalogue and sensitive-action matrix.
- [ ] Approve and provision predefined role templates and initial permission catalogue.
- [ ] Expose role-management API endpoints after the permission bootstrap is approved and integration-tested.
- [ ] Add cross-tenant and cross-property integration tests.
- [ ] Decide inheritance/precedence only after explicit product approval; until then, exact-scope only.

### 1.6 RLS enforcement
- Transaction-local tenant and actor context.
- Non-owner application database role with minimum required privileges.
- RLS policies per table based on actual access rules, not generic copy/paste.
- Security-invoker views where needed.
- Verify direct SQL access cannot bypass intended tenant boundaries.

### 1.7 Tenant, brand and property management
- Business profile and settings.
- Brand creation and configuration.
- Property creation, timezone, status and hierarchy.
- Membership assignments at permitted scopes.
- Audit history and safe lifecycle transitions.

### 1.8 Physical inventory
- Buildings, floors, rooms, beds/berths, lockers and essential facilities.
- Bulk creation/import with validation and idempotency.
- Inventory status and maintenance blocking.
- Availability derived from assignments, not trusted from stale client state.

### 1.9 Resident lifecycle and occupancy
- Tenant-scoped resident profiles and resident codes.
- Enquiry/application/booking/admission/check-in/check-out flows.
- Bed allocation, transfer, extension and cancellation.
- Immutable stay and assignment history.
- Resident duplicate handling within the confirmed identity boundaries.
- End-to-end workflow: create property → room/bed → resident → assign bed → check in → check out → bed becomes available.

### 1.10 Management web MVP
- Authenticated app shell and tenant/property selector.
- Dashboard, property setup, inventory, residents and occupancy screens.
- Accessible forms, loading/empty/error states and responsive layouts.
- API-generated contracts and typed client integration.
- Do not show unfinished capabilities as active product features.

**Exit gate:** a business owner can securely onboard, configure a property, register a resident, allocate/check in a bed, and check out the resident without cross-tenant data exposure.

## Phase 2 — Finance and day-to-day operations

### 2.1 Finance foundations
- INR stored as integer paise.
- Immutable ledger/financial event model and audit history.
- Idempotent financial writes and unique references.
- Separate payment capture, allocation, refund and adjustment concepts.

### 2.2 Rent and billing operations
- Rent plans, billing cycles and effective-dated changes.
- Invoice generation, line items, due dates and credit/debit adjustments.
- Manual payment recording and allocation.
- Deposits, advances, refunds and outstanding balances.
- Receipts and resident account statements.
- Payment gateway integrations remain deferred until provider economics and zero-cost constraints are explicitly resolved.

### 2.3 Food and mess
- Menus, meal preferences and opt-in/out rules.
- Meal counts and operational summaries.
- Food inventory/purchasing only after core menu workflows are stable.

### 2.4 Complaints and maintenance
- Resident complaint/request intake.
- Assignment, priority, status transitions and comments.
- Maintenance work orders, asset links and completion evidence.
- Private complaints remain private and access-controlled.

### 2.5 Staff, housekeeping and cleaning
- Staff records and scoped access.
- Task schedules, assignment and completion history.
- Cleaning checklists and exception tracking.
- Avoid collecting unnecessary employee/resident sensitive data.

### 2.6 Notices and communication
- Announcements and audience targeting by tenant/property.
- Notification preference model and in-app notification inbox.
- Email/SMS/push adapters only after provider and free-only review.
- Preserve original user-generated content and language.

**Exit gate:** routine rent collection, dues, resident communication and core service requests are manageable with auditable records.

## Phase 3 — Complete accommodation modules and resident experience

### 3.1 Visitor access
- Visitor pre-registration, check-in/out and host approval.
- Retention and privacy controls for visitor records.

### 3.2 Parking and facilities
- Parking inventory, assignment and availability.
- Facility/equipment catalogue and lifecycle.
- Maintenance schedules and asset history.

### 3.3 Laundry and additional services
- Service catalogue, requests, status and charges where approved.
- Track fulfilment and disputes without overloading core resident records.

### 3.4 Resident portal
- Resident profile and permitted stay history.
- Own invoices, payment records, notices, requests and documents.
- Resident-controlled preferences and privacy actions.
- Keep cross-business records separated and disclosure governed by D37–D39.

### 3.5 Global resident identity and authorised references
- Resident identity verification and account linking.
- Secure duplicate resolution and audited privileged merge.
- Resident-authorised cross-business reference request/approval/dispute/expiry.
- Unified resident dashboard restricted to the resident and permitted records.
- No global searchable blacklist or unrestricted business-to-business record sharing.

### 3.6 Localization
- Shared i18next resource foundation and English source strings.
- User preference and tenant/brand/property allowed-language resolution.
- Reviewed Telugu and Hindi resources before declaring those locales production-ready.
- Locale-aware dates, numbers, INR, accessibility and PDF font tests.
- No paid translation API.

### 3.7 Reporting and exports
- Property occupancy, finance and operations reports.
- CSV/PDF export with same authorization rules as source data.
- Audit sensitive exports and expire generated artifacts.
- KPI formulas must be documented and tested.

### 3.8 Community and marketplace
- Groups, moderation, posting and participation controls.
- Marketplace workflows only after safety, privacy, dispute and operating rules are specified.
- Do not introduce payments or commissions while commercial decisions remain open.

**Exit gate:** resident self-service and the confirmed operational modules work with scoped authorization, privacy and audit controls.

## Phase 4 — Mobile, realtime and white-label SaaS

### 4.1 Resident Android application
- React Native + Expo application as selected in D29.
- Reuse API contracts and shared translation resources.
- Secure token/session storage and device logout.
- Offline-safe read experiences and explicit conflict handling for writes.

### 4.2 Realtime and notifications
- Authenticated Socket.IO connections.
- Server-authorized room joins and tenant/property scoping.
- Reconnect, missed-event catch-up, duplicate handling and delivery state.
- Scale-out adapter only when measured need and free-only review justify it.

### 4.3 White-label and domains
- Tenant/brand theming and permitted customization.
- Platform subdomain routing.
- Custom-domain verification and lifecycle.
- HTTPS automation only with a verified zero-cost approach and operational fallback.

### 4.4 Subscription and entitlements
- Entitlement model and usage metering designed independently of final prices.
- Preserve undecided pricing and billable-capacity alternatives.
- Do not activate billing, trials, payment gateways or price enforcement until explicit decisions exist.

### 4.5 Platform administration
- Tenant lifecycle, support access and reason-coded audit.
- Least-privilege support tooling; no silent tenant/RLS bypass.
- Tenant suspension, export and offboarding workflows.

**Exit gate:** stable web/mobile operations, tenant branding, realtime authorization and safe tenant lifecycle.

## Phase 5 — Production readiness, reliability and scale

### 5.1 Security assurance
- Threat model and security review for auth, RLS, files, realtime, exports and support access.
- Dependency/license audit and secret scanning.
- Rate limits, abuse protection and audit review.
- Independent tenant isolation and authorization test suite.

### 5.2 Backups and recovery
- Database and file backup consistency.
- Restore drills and documented RPO/RTO.
- Tenant-level export and offboarding verification.
- Migration rollback/forward-fix procedures.

### 5.3 Observability and incident response
- Structured logs with sensitive-data redaction.
- Health/readiness checks and actionable metrics.
- Error tracking and incident runbooks.
- No paid telemetry service unless policy is explicitly changed.

### 5.4 Performance and capacity
- Query plans, indexes, pagination and bounded exports.
- Load tests for realistic property/tenant concurrency.
- Realtime, database pool and background-job limits.
- Shared/dedicated database placement only when justified by measured requirements.

### 5.5 Release and operations
- Environment separation and secret rotation.
- Reproducible CI/CD and migration gates.
- Accessibility, browser/device and regression matrix.
- Privacy/legal review and customer support processes.
- Production launch checklist and rollback plan.

**Exit gate:** operational ownership, tested recovery, security sign-off, predictable deployment and measurable reliability.

## Execution queue (current)

1. **P0 — Database foundation and occupancy integrity:** complete; migrations, invariants and concurrent bed allocation are green after PR #9.
2. **P1 — Supabase Auth web foundation:** complete in PR #7; Google provider configured by product owner.
3. **P2 — Web session lifecycle:** complete in PR #7; runtime email delivery and end-to-end OAuth still require deployment verification.
4. **P3 — NestJS Auth token verification and WENORAQ identity mapping:** complete in PRs #7 and #10.
5. **P4 — First-business onboarding:** implemented in PR #11; production smoke test remains pending. Additional authenticated tenant creation and active-membership listing are implemented in the tenant-onboarding follow-up; runtime verification remains pending.
6. **P5 — Scoped assignments and RBAC:** exact-scope evaluator and audited permission-gated role-management service implemented in PR #11; permission catalogue, predefined role bootstrap and policy approval remain.
7. **P6 — Transaction-local tenant context and RLS enforcement:** pending complete policy and least-privilege database role design.
8. **P7 — Expo mobile authentication:** pending; secure session persistence, OAuth browser flow and app deep links.

Continue in dependency order and record any risk-driven reordering here.

## Progress tracking

A part is **complete** only when its code, migration (if needed), tests, documentation and CI checks are complete. A merged PR is not considered complete if the deployed/runtime configuration is missing. Keep this queue current and link each part to its PR and CI run in the relevant implementation status update.


## Barber shop / salon vertical — MVP foundation (Dec 17, 2026)
- Added an explicit business type at tenant creation: accommodation (default for existing tenants) or barber shop/salon.
- Onboarding now captures the business type and the dashboard identifies the selected vertical.
- Next MVP slice: tenant-scoped services, staff, customers and appointments with daily schedule and basic revenue summary.
- Do not expose operational endpoints until the minimum permission catalogue and initial owner/admin assignment policy are explicitly approved. The existing fail-closed authorization boundary remains in force.
- Initial release intentionally excludes inventory, loyalty, commissions, automated messaging and advanced analytics.
