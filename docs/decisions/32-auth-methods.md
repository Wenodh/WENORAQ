# D32 — Multiple Authentication Methods

**Status:** Confirmed product direction

## Decision and alternatives
Email/password, mobile OTP, Google sign-in and optional future passkeys.

## Functional and business requirements
All methods resolve to one internal user identity. Start progressively with email/password; add methods only after security, provider terms and zero-cost review. Account linking must prove control of both identities. OTPs are short-lived, one-time and rate-limited. OAuth state/nonce/redirect validation is required. Login does not grant tenant membership.

## Security, data and implementation implications
Treat this as product direction, not proof of implementation. Keep authorization server-side, preserve audit history, apply tenant/scope isolation and use consistent rules across web, mobile, APIs, jobs and realtime. Review every dependency, hosted service and licence against docs/FREE_ONLY_POLICY.md before adoption.

## Acceptance criteria
- Behaviour matches the selected direction and its explicit constraints.
- Relevant state changes are attributable and auditable.
- Tenant and role boundaries are tested where applicable.
- No client-side-only enforcement or unapproved paid dependency.

## Deferred / not approved
OTP provider/channel, Google setup, account-linking UX, passkey timing and recovery.

## Change governance
If this decision changes, update this file first, then the decision index, docs/PRODUCT_DECISIONS.md and dependent specifications. Do not promote a recommendation or open alternative to confirmed without owner approval.
