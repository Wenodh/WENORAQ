# Decision 08 — Platform Super Administration

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/08-platform-administration.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((Decision 08 — Platform Super Administration))
   "✨ Objective"
   "✨ Required capability areas"
   "👥 Privileged access"
   "👥 Tenant boundary"
   "⏳ Open"
   "✨ Related"
```

**Status:** Confirmed capability scope; workflows and permissions to be specified.

## ✨ Objective
WENORAQ needs a platform-level control plane separate from tenant operations. Platform Super Admin functions must not be confused with Business Owner permissions.

## ✨ Required capability areas
- Tenant/business onboarding, verification, suspension, reactivation and closure.
- Subscription, manual payment verification, trial and lifecycle administration.
- Global module catalogue, platform availability, feature flags and staged rollouts.
- Officially supported languages and platform defaults.
- Platform-level roles, staff access and privileged action controls.
- Tenant support workflows, support tickets and audited access.
- Explicit support impersonation with reason, scope, actor, start/end and audit trail.
- Platform-level operational and adoption analytics.
- Security events, abuse reports, incident management and service health.
- Controlled exports and account/data lifecycle operations.

## 👥 Privileged access
Use least privilege and separate platform roles. Impersonation must be explicit, reason-coded, narrowly scoped, time-bounded where practical and fully audited. It must not silently bypass tenant isolation or become a routine troubleshooting shortcut.

## 👥 Tenant boundary
Platform administration is not a shortcut around tenant authorization. Support actions must use explicit audited service paths. Tenant owners retain control of their own business configuration within platform and subscription constraints.

## ⏳ Open
Exact platform role matrix, tenant verification requirements, support case model, impersonation restrictions, incident workflow and admin dashboard KPIs remain open.

## ✨ Related
[Module configuration](03-module-configuration-and-entitlements.md) · [Access model](02-user-access-and-role-model.md) · [Security](../SECURITY_PRIVACY.md) · [Subscriptions](../SUBSCRIPTIONS.md)
