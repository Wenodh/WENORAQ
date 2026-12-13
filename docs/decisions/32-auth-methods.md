# D32 — Multiple Authentication Methods

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/32-auth-methods.md`

**Status:** Confirmed product direction

## Decision

WENORAQ supports:
- Email and password authentication.
- Google OAuth sign-in.
- An extensible set of additional OAuth/OIDC providers supported by Supabase Auth, enabled only when their credentials and callback configuration are supplied.

All methods resolve to one Supabase Auth identity and one WENORAQ internal user identity. The same identity system is shared by the web app, resident mobile app and NestJS API.

## Functional requirements

- Email registration, sign-in, email confirmation and password recovery.
- OAuth authorization-code flow with PKCE and a validated callback.
- Google is the first social provider. Provider support is configuration-driven so GitHub, Microsoft/Azure, Apple, GitLab, Discord and other supported providers can be enabled without a new identity implementation.
- Account linking must prove control of both identities; do not automatically merge accounts based only on matching email addresses.
- Login does not grant tenant membership, property access or a business role.
- Phone OTP remains a resident contact-verification, activation, recovery or step-up mechanism where required by D37; it is not the primary account sign-in method. Its delivery provider is deferred.
- Passkeys are deferred.

## Security and data implications

- Supabase Auth owns credentials, password hashing, provider federation, access tokens, refresh tokens, email verification and password recovery.
- WENORAQ owns internal user profiles, tenant memberships, roles, permissions, audit records and all business authorization.
- Never use user-editable `user_metadata` for authorization decisions.
- Never expose Supabase secret/service-role keys to browser or mobile clients.
- Validate redirect destinations and use PKCE for web OAuth.
- Review every dependency, hosted service and licence against `docs/FREE_ONLY_POLICY.md`.
- The selected Supabase project is currently shared with Wenodh-Academy. Supabase Auth users and provider settings are project-wide, not isolated by PostgreSQL schema. WENORAQ must map Auth UUIDs to its own internal user records and must not treat the shared Auth user pool as a tenant boundary.

## Acceptance criteria

- Email/password sign-up and sign-in work through Supabase Auth.
- Email confirmation and recovery redirects return to WENORAQ safely.
- Google OAuth works after its external credentials are configured.
- Additional OAuth providers can be enabled through configuration without changing the identity model.
- NestJS verifies Supabase-issued access tokens before resolving WENORAQ membership.
- No client-side-only authorization and no custom password/token implementation.

## Deferred

- Which additional OAuth providers to activate beyond Google.
- Passkeys and advanced MFA/enterprise SSO.
- OTP delivery provider/channel and operational limits; preserve D37's resident verification use cases.
- Final email delivery provider and production deliverability configuration.

## Change governance

This record supersedes the former D33 custom-auth direction for identity and credential management. Update the decision index, product decision register, execution plan and implementation status whenever the authentication architecture changes.
