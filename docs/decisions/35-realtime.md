# D35 — Socket.IO Realtime Communication

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/35-realtime.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D35 — Socket.IO Realtime Communication))
   "🧭 Decision and alternatives"
   "✨ Functional and business requirements"
   "🔐 Security, data and implementation implications"
   "✅ Acceptance criteria"
   "⏳ Deferred / not approved"
   "🧭 Change governance"
```

**Status:** Confirmed direction

## 🧭 Decision and alternatives
NestJS WebSocket gateways using Socket.IO. Other considered approaches included SSE, hybrid SSE/WebSockets and polling.

## ✨ Functional and business requirements
Use for chat, presence, notifications, announcements, visitor approvals, maintenance/housekeeping and live dashboards. Authenticate connections; authorize every room join/event; derive room names from trusted context. Persist important events in PostgreSQL and use an outbox, event IDs, acknowledgements, idempotency, reconnect and missed-event catch-up. Start single-instance; add a self-hosted adapter/broker only when needed.

## 🔐 Security, data and implementation implications
Treat this as product direction, not proof of implementation. Keep authorization server-side, preserve audit history, apply tenant/scope isolation and use consistent rules across web, mobile, APIs, jobs and realtime. Review every dependency, hosted service and licence against docs/FREE_ONLY_POLICY.md before adoption.

## ✅ Acceptance criteria
- Behaviour matches the selected direction and its explicit constraints.
- Relevant state changes are attributable and auditable.
- Tenant and role boundaries are tested where applicable.
- No client-side-only enforcement or unapproved paid dependency.

## ⏳ Deferred / not approved
Broker, multi-instance topology, retention, delivery guarantees and scale thresholds.

## 🧭 Change governance
If this decision changes, update this file first, then the decision index, docs/PRODUCT_DECISIONS.md and dependent specifications. Do not promote a recommendation or open alternative to confirmed without owner approval.
