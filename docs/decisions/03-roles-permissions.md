# D03 — Predefined and Custom Roles with Granular Permissions

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/03-roles-permissions.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((D03 — Predefined and Custom Roles with Granular Permissions))
   "⏳ Alternatives considered"
   "✨ Selected direction and functional requirements"
   "✨ Business rules and constraints"
   "🔐 Architecture, data and security implications"
   "✅ Acceptance criteria"
   "⏳ Deferred / not approved"
   "🧭 Governance"
```

**Status:** Confirmed  
**Decision:** Hybrid model: predefined roles plus custom roles, with granular permissions.

## ⏳ Alternatives considered
Fixed roles only; fully custom roles; hybrid.

## ✨ Selected direction and functional requirements
Predefined examples: Business Owner/Admin, Brand Manager, Property Manager, Warden, Accountant, HR/Staff Manager, Kitchen Manager, Maintenance, Housekeeping, Security and Resident. Tenant custom roles may include Assistant Warden, Senior Accountant, Regional Manager, Receptionist. Permission verbs include View, Create, Edit, Delete, Approve, Export and Manage.

## ✨ Business rules and constraints
Roles are permission bundles, not proof of membership. Custom roles cannot grant platform privileges. Sensitive actions such as refunds, adjustments, exports and role changes need restricted permissions and audit.

## 🔐 Architecture, data and security implications
Model Role, Permission, RolePermission and scoped UserAssignment separately. Enforce across REST, GraphQL, WebSockets, jobs and file access.

## ✅ Acceptance criteria
- The implemented product behaviour matches the selected direction.
- Authorization and tenant scope are enforced server-side wherever relevant.
- Historical and audit data are retained where the domain requires it.
- UI, API, background jobs and realtime behaviour remain consistent.
- Documentation and tests cover the decision before implementation is considered complete.

## ⏳ Deferred / not approved
Full permission catalogue, inheritance/deny precedence and approval matrix.

## 🧭 Governance
This document records product discovery, not proof of implementation. Recommendations and deferred items must not be treated as approved requirements. Update this document first if the decision changes, then update the decision index and dependent product/architecture documents.
