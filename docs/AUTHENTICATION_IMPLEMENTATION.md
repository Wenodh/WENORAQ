# Authentication implementation status

## Selected architecture

WENORAQ uses Supabase Auth for identity and credentials. NestJS remains responsible for authorization, tenant membership, roles and permissions.

### Selected methods

- Email/password registration and sign-in.
- Email confirmation and password recovery.
- Google OAuth as the first social provider.
- Configuration-driven support for other Supabase-supported OAuth/OIDC providers.

Phone OTP remains a resident contact-verification, activation, recovery or step-up mechanism under D37; its delivery provider is deferred. Passkeys are deferred.

## Current implementation scope

The web integration is being delivered in small parts:
1. Supabase browser/server client utilities using `@supabase/ssr`.
2. Email/password sign-up and sign-in UI.
3. OAuth initiation and PKCE callback handling.
4. Session refresh through Next.js Proxy.
5. NestJS bearer-token verification using Supabase Auth's `getUser(accessToken)` endpoint.
6. Resolve the verified Auth subject to an active WENORAQ internal user before tenant context or business authorization. Protected tenant routes use the ordered guard chain `SupabaseAuthGuard → WenoraqIdentityGuard → TenantContextGuard`; onboarding routes may use the verified external identity without the internal identity guard until the first internal user is provisioned.
7. Native Expo session persistence and deep links in the mobile phase.

## Shared project warning

The Supabase project currently used by WENORAQ is also named Wenodh-Academy. Supabase Auth users and Auth provider settings are shared at project level. The `wenoraq` database schema is separate from Academy's `public` schema, but this does not isolate Auth users or Auth configuration. WENORAQ must maintain its own internal identity and membership records and must never infer tenant access from authentication alone. Existing internal users are not auto-linked by email; only an explicit, verified provisioning/linking flow may set `auth_subject`.

## External configuration still required

- Configure the WENORAQ site URL and allowed callback URLs in Supabase Auth.
- Create Google OAuth credentials in Google Cloud and configure the Google provider in Supabase.
- Add any further provider credentials before enabling those providers.
- Configure and verify production email delivery and templates.

The NestJS API guard validates each supplied access token with Supabase Auth (an authoritative network verification, not merely JWT decoding). This adds an Auth-service round trip; local JWKS verification can be evaluated after asymmetric signing keys are configured and key rotation is tested.

No secrets or provider credentials belong in Git. No Academy application tables or hosted database schema changes are required for this authentication integration.
