# First-business onboarding

**Status:** Implemented in PR #11; production verification remains pending.

## Flow

1. The user signs in through Supabase Auth.
2. The web app obtains the current access token from the Supabase session.
3. The NestJS API verifies the bearer token with Supabase Auth.
4. The API creates the WENORAQ internal user (if not already provisioned), business/tenant and active tenant membership in one Prisma transaction.
5. The transaction records a `BUSINESS_CREATED` audit event.
6. The dashboard reads active business memberships from the authenticated onboarding-status endpoint.

## Security boundaries

- The Auth subject comes only from the server-verified Supabase user. The browser cannot submit an internal user ID, tenant ID, role or membership status.
- Email is copied only as a profile attribute; it is never used to link an existing WENORAQ identity.
- A business slug is derived server-side from the business name. A unique constraint remains the final concurrency guard.
- Repeated submissions for the same authenticated identity and same active business slug return the existing membership rather than creating a duplicate.
- A different business cannot be created through the first-business endpoint once the account has a membership. Multi-business management is a separate capability.
- User, tenant, membership and audit event are created atomically.
- The endpoint creates an active tenant membership only. It does **not** invent a Business Owner role or permission catalogue. D02/D03 scoped assignments and RBAC must be implemented before operational business APIs are exposed.
- No Wenodh Academy application tables or the shared Supabase Auth configuration are modified.

## API

- `GET /api/v1/onboarding/status` — returns the authenticated WENORAQ user's active business memberships.
- `POST /api/v1/onboarding/business` — accepts `{ "name": "Business name" }` and creates the first business.

Both routes require a valid Supabase bearer access token. The API uses `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`.

## Web configuration

Set `NEXT_PUBLIC_API_BASE_URL` to the deployed NestJS API origin. Local development defaults to `http://localhost:4000`. Configure the API's `WEB_ORIGIN` to the web app origin for CORS.

## Remaining work

- Implement the D02 business/brand/property scoped assignment model.
- Implement D03 predefined/custom roles, permissions and deny-by-default policy evaluation.
- Add tenant switching only after membership and scope authorization are enforced.
- Add deployment-level OAuth/onboarding smoke tests and verify API/web environment configuration.


## D02/D03 authorization foundation

PR #11 also adds the first authorization data and evaluation layer:

- Tenant-scoped roles, a global permission-key registry, role-permission links and scoped user assignments are separate models.
- An assignment is anchored to an active tenant membership and can target exactly one business, brand or property scope.
- Database foreign keys prevent assignments from crossing tenant, brand or property boundaries; a check constraint enforces the selected scope shape.
- The authorization service checks active user, tenant, membership, role, assignment and non-expired assignment state.
- The role-management service supports permission-gated custom-role creation, replacement of custom-role permissions, scoped assignment, expiry handling and revocation; each mutation is audited.
- Role-management service methods require the exact `access.roles.manage` permission at the relevant scope. Since the complete permission catalogue and initial sensitive-action policy are deferred, that key is not seeded and these operations remain unavailable until an approved role/permission bootstrap exists.
- Predefined role permission bundles cannot be edited by tenant custom-role management. Platform-only permissions are rejected when assigning permissions to tenant custom roles.
- Permission evaluation is exact-scope only. A business assignment does not implicitly authorize brand/property operations, and brand assignments do not implicitly authorize property operations.
- Platform-only permissions are excluded from tenant role evaluation.

The permission registry is intentionally not seeded yet. D03 defers the complete permission catalogue, sensitive-action matrix and inheritance/deny precedence. No default owner/admin permission bundle is invented in this PR. The first business creator receives an active tenant membership, but operational APIs must remain closed until approved permissions are defined and assigned.

## Remaining authorization work

- Confirm the initial permission catalogue and sensitive-action policy.
- Provision predefined role templates and approved permission catalogue; expose role-management endpoints only after permission bootstrap and integration tests.
- Define any scope inheritance and precedence only after product approval.
- Add API integration tests for permission enforcement and cross-tenant/brand/property denial; add tenant-context/RLS integration tests before any tenant-owned API is exposed.
- Add transaction-local tenant context and RLS under D27 before exposing tenant-owned data APIs.


## Business vertical selection
The first-business onboarding flow accepts an explicit business type. Existing tenants are migrated as `ACCOMMODATION`; new accounts can choose `ACCOMMODATION` or `BARBER_SHOP`. The barber-shop operational module is not exposed yet: service, staff, customer and appointment APIs must remain behind the approved scoped-permission policy.
