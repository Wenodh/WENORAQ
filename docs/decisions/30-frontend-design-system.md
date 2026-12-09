# D30 — Hybrid Frontend Design System

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/30-frontend-design-system.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D30 — Hybrid Frontend Design System))
   "🧭 Decision and alternatives"
   "✨ Functional and business requirements"
   "🔐 Security, data and implementation implications"
   "✅ Acceptance criteria"
   "⏳ Deferred / not approved"
   "🧭 Change governance"
```

**Status:** Confirmed direction

## 🧭 Decision and alternatives
Tailwind CSS + shadcn/ui + custom WENORAQ components. Alternatives were Material UI and fully custom UI.

## ✨ Functional and business requirements
Use Tailwind for styling, shadcn/ui as a source-customisable accessible foundation, and custom accommodation components for occupancy, bed allocation, resident timelines, finance and maintenance. Maintain design tokens and responsive states. Android uses native-compatible components rather than web-only shadcn components. Verify licences and dependencies.

## 🔐 Security, data and implementation implications
Treat this as product direction, not proof of implementation. Keep authorization server-side, preserve audit history, apply tenant/scope isolation and use consistent rules across web, mobile, APIs, jobs and realtime. Review every dependency, hosted service and licence against docs/FREE_ONLY_POLICY.md before adoption.

## ✅ Acceptance criteria
- Behaviour matches the selected direction and its explicit constraints.
- Relevant state changes are attributable and auditable.
- Tenant and role boundaries are tested where applicable.
- No client-side-only enforcement or unapproved paid dependency.

## ⏳ Deferred / not approved
Brand tokens, chart/table libraries and component governance.

## 🧭 Change governance
If this decision changes, update this file first, then the decision index, docs/PRODUCT_DECISIONS.md and dependent specifications. Do not promote a recommendation or open alternative to confirmed without owner approval.
