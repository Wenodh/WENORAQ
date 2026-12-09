# Decision 03 — Hierarchical Module Configuration

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/03-module-configuration-and-entitlements.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((Decision 03 — Hierarchical Module Configuration))
   "🧭 Decision"
   "✨ Keep three concepts separate"
   "✨ Effective availability"
   "✨ Configuration behaviour"
   "✨ Dependency handling"
   "✨ Technical implications"
   "⏳ Open"
   "✨ Related specifications"
```

**Status:** Confirmed

## 🧭 Decision
Feature/module availability is controlled hierarchically:

Platform Super Admin → Business/Tenant Owner → Brand → Property.

A lower level may configure or override an inherited setting only within the authority granted by every higher level. A lower level cannot re-enable a capability disabled above it.

## ✨ Keep three concepts separate
1. **Platform availability:** whether WENORAQ offers the capability at all.
2. **Subscription entitlement and tenant configuration:** whether the tenant is entitled to and has enabled the capability.
3. **User permission:** whether this particular user can perform an action within the enabled capability.

A module being enabled does not grant every user access.

## ✨ Effective availability
A capability is available at a property only when platform availability, tenant entitlement, tenant enablement and applicable ancestor settings permit it. Brand/property overrides can narrow or configure behaviour but cannot exceed an ancestor's hard disable or subscription entitlement.

## ✨ Configuration behaviour
- Platform admins manage global availability, rollout and platform defaults.
- Business owners manage tenant enablement and may delegate configuration.
- Brand/property admins configure local operation and permitted overrides.
- Record who changed a setting, when, previous value, new value and reason where appropriate.
- Respect dependencies. Disabling a feature must not corrupt occupancy, invoices, payment history or other records.
- Disabling a module hides/blocks new workflows according to policy; it never deletes historical records.
- Re-enabling restores authorised access to retained records, subject to retention rules.

## ✨ Dependency handling
Represent module dependencies explicitly. Before disabling a module, show impacted workflows and require a safe migration/alternative where needed. Example: resident lifecycle, occupancy and billing cannot be made inconsistent by disabling a resident-facing UI module.

## ✨ Technical implications
Use separate models for platform feature flags, subscription entitlements, tenant/brand/property configuration and permission grants. Compute effective configuration server-side and cache with safe invalidation. Every API, job, report and realtime subscription must enforce it.

## ⏳ Open
Exact module catalogue, dependency graph, plan entitlements, inheritance merge rules, rollout controls and emergency overrides are implementation design items.

## ✨ Related specifications
[Subscription](../SUBSCRIPTIONS.md) · [Architecture](../ARCHITECTURE.md) · [Data model](../DATA_MODEL.md)
