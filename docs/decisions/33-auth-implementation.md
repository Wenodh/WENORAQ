# D33 — Supabase Auth with WENORAQ-Owned Authorization

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/33-auth-implementation.md`

**Status:** Confirmed architecture

## Decision

Use the existing Supabase Auth service as WENORAQ's identity provider. Do not build or maintain a parallel NestJS password, OAuth, access-token or refresh-token system.

Supabase Auth owns:
- Email/password credentials and password hashing.
- OAuth/OIDC provider integrations.
- Email confirmation and password recovery.
- Access-token issuance and refresh-token rotation/revocation.
- Authentication session lifecycle.

WENORAQ owns:
- Its internal user profile and lifecycle.
- Business, brand and property memberships.
- Roles, permissions and scoped authorization.
- Tenant context, audit history and resident/business workflows.

## Application integration

- **Next.js web:** use `@supabase/ssr` with request-scoped server clients, browser clients, PKCE callback handling and cookie refresh through the Next.js Proxy.
- **React Native + Expo:** use the Supabase JavaScript client with secure native session persistence and app deep links. Implement in the mobile phase.
- **NestJS API:** validate Supabase access tokens on every protected request using Supabase's supported server-side verification approach. Never trust decoded-but-unverified claims.
- **Prisma:** continue using the separate `wenoraq` schema for WENORAQ business data. Map the Supabase Auth UUID to a unique WENORAQ internal user record; do not copy or manage passwords in Prisma.

## Shared Supabase project boundary

The current Supabase project is named `Wenodh-Academy` and is also used for the WENORAQ database schema. Supabase Auth configuration and `auth.users` are project-wide; PostgreSQL schema separation does not create a separate Auth tenant.

Consequences:
- WENORAQ user identities must be linked explicitly to internal WENORAQ users.
- WENORAQ authorization must check WENORAQ's own membership records, never just the existence of a Supabase Auth user.
- Provider enablement, redirect allowlists, email templates and Auth rate limits are shared project settings.
- Do not modify Wenodh-Academy's application tables or public schema as part of WENORAQ authentication.
- Revisit a dedicated Supabase project only if separate identity pools, branding, compliance or operational isolation becomes necessary and a zero-cost path is verified.

## Security requirements

- Use publishable keys in public clients; never expose secret/service-role keys.
- Use PKCE for OAuth and safe, allowlisted callback destinations.
- Never use user-editable `user_metadata` for authorization.
- Treat the `x-tenant-id` header as an untrusted selector; verify active membership server-side.
- Keep tenant and role checks in NestJS and enforce database isolation independently.
- Do not grant tenant access merely because a user authenticated successfully.
- Keep Supabase clients request-scoped on server runtimes; do not share user-bound sessions globally.
- Review package versions, licences and service limits against the free-only policy.

## Acceptance criteria

- Web email/password and configured OAuth flows use Supabase Auth.
- API protected routes reject missing, malformed, expired and invalid Supabase access tokens.
- The verified Auth subject maps to exactly one active WENORAQ user identity.
- Tenant membership and permissions are independently verified.
- No custom password hashes, access-token signing keys or refresh-token tables are introduced for the same identity flow.

## Deferred

- Native mobile auth integration and deep-link registration.
- Which OAuth providers beyond Google are enabled.
- Dedicated WENORAQ Supabase Auth project versus shared project.
- Final email delivery provider, sender domain and production deliverability.
- MFA and enterprise SSO.
