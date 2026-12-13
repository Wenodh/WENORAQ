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
