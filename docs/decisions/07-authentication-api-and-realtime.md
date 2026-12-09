# Decision 07 — Authentication, API and Realtime

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/07-authentication-api-and-realtime.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((Decision 07 — Authentication, API and Realtime))
   "✨ Authentication foundation"
   "🔐 Security requirements"
   "✨ REST and GraphQL"
   "🏗️ Realtime"
   "✨ Reliability"
   "⏳ Open"
   "✨ Related"
```

**Status:** Confirmed direction; detailed protocols and providers remain open.

## ✨ Authentication foundation
Use a custom NestJS authentication module rather than making an external identity SaaS a mandatory dependency.

Required login methods identified during discovery:
- Email and password.
- Mobile OTP.
- Google sign-in.
- Passkeys may be considered in a later phase.

Implement methods progressively. Email/password is a reasonable first milestone. OTP delivery and Google OAuth must pass free-only, privacy and reliability review; no paid SMS/email/identity provider is approved.

## 🔐 Security requirements
Secure password hashing, session/token rotation, revocation, recovery controls, login throttling, abuse detection, audit events and secure cookie/token handling. Authentication only proves identity; it does not grant tenant, brand, property or module access. Use [Decision 02](02-user-access-and-role-model.md) for authorization.

## ✨ REST and GraphQL
Use REST for conventional resource workflows, commands, authentication and integrations. Use GraphQL only where client-specific aggregation (such as dashboards) has a demonstrated benefit. Both transports call the same domain/application services and enforce identical authorization.

REST APIs should have OpenAPI documentation and generated clients where useful. GraphQL requires pagination, depth/complexity limits and field-level access controls. Neither API is allowed to bypass tenant/module/permission checks.

## 🏗️ Realtime
NestJS WebSocket gateways with Socket.IO are the selected direction for chat, presence and interactive notifications. Persist messages and important events durably; sockets are delivery, not the source of truth.

Every connection must authenticate. Every room join/subscription is authorised server-side. Scope rooms by tenant, brand, property and relevant record. A client-supplied tenant or room name never proves access. Begin with the simplest single-instance event path; add a self-hosted broker only when measured multi-instance requirements justify it.

## ✨ Reliability
Use outbox patterns for events that must not be lost, idempotent consumers, reconnect/resync and delivery status where meaningful. WebSocket disconnects must not destroy messages or notifications.

## ⏳ Open
Session model, MFA policy, password reset design, OTP transport, Google OAuth configuration, GraphQL launch scope, API versioning, rate limits, broker and socket scale-out remain to be designed.

## ✨ Related
[Access and roles](02-user-access-and-role-model.md) · [Communications](../modules/COMMUNICATIONS.md) · [Security and privacy](../SECURITY_PRIVACY.md) · [Free-only policy](../FREE_ONLY_POLICY.md)
