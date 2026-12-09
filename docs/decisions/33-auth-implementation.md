# D33 — Custom NestJS Authentication Architecture

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/33-auth-implementation.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D33 — Custom NestJS Authentication Architecture))
   "🧭 Decision and alternatives"
   "✨ Functional and business requirements"
   "🔐 Security, data and implementation implications"
   "✅ Acceptance criteria"
   "⏳ Deferred / not approved"
   "🧭 Change governance"
```

**Status:** Confirmed direction

## 🧭 Decision and alternatives
Build initial authentication in NestJS rather than relying on a hosted identity provider. Alternatives included self-hosted Keycloak and hybrid identity.

## ✨ Functional and business requirements
Use Argon2id password hashing, short-lived access tokens, rotated/revocable refresh sessions, optional Google OAuth adapter, pluggable OTP verification/delivery, one-time recovery, device/session revocation and abuse throttling. Authentication is separate from authorization. Never log secrets; validate OAuth issuer/audience/signature/state/nonce and protect cookie flows against CSRF where relevant.

## 🔐 Security, data and implementation implications
Treat this as product direction, not proof of implementation. Keep authorization server-side, preserve audit history, apply tenant/scope isolation and use consistent rules across web, mobile, APIs, jobs and realtime. Review every dependency, hosted service and licence against docs/FREE_ONLY_POLICY.md before adoption.

## ✅ Acceptance criteria
- Behaviour matches the selected direction and its explicit constraints.
- Relevant state changes are attributable and auditable.
- Tenant and role boundaries are tested where applicable.
- No client-side-only enforcement or unapproved paid dependency.

## ⏳ Deferred / not approved
Token format, cookie strategy, session lifetime, MFA and recovery edge cases.

## 🧭 Change governance
If this decision changes, update this file first, then the decision index, docs/PRODUCT_DECISIONS.md and dependent specifications. Do not promote a recommendation or open alternative to confirmed without owner approval.
