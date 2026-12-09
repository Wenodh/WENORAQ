# Decision 02 — User Access, Roles and Permissions

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/decisions/02-user-access-and-role-model.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((Decision 02 — User Access, Roles and Permissions))
   "🧭 Decision"
   "✨ Example"
   "👥 Predefined role catalogue"
   "🗄️ Permission model"
   "✨ Evaluation rules"
   "✨ Administration"
   "👥 Resident and staff identities"
   "⏳ Open design work"
```

**Status:** Confirmed direction; detailed permission matrix remains to be designed.

## 🧭 Decision
Use flexible multi-level user assignments with a hybrid role model: predefined roles plus tenant-defined custom roles and granular permissions.

A user may be assigned at business, brand or property scope and may hold different roles at each scope. One person can access multiple properties when explicitly authorised.

## ✨ Example
A person may be a business-level accountant, a Property Manager at Property A1, and read-only at Property B2. These are separate scoped grants, not one global role.

## 👥 Predefined role catalogue
Initial role candidates:
- Business Owner and Business Admin
- Brand Manager and Property Manager
- Warden
- Accountant
- HR/Staff Manager
- Kitchen Manager
- Maintenance Staff
- Housekeeping Staff
- Security Staff
- Resident

Custom roles may include Assistant Warden, Senior Accountant, Regional Manager, Kitchen Supervisor and Receptionist. Names are starter templates, not a fixed exhaustive list.

## 🗄️ Permission model
Permissions should be action-oriented and resource/module-aware: View, Create, Edit, Delete, Approve, Export and Manage. Sensitive operations (refunds, financial adjustments, permission changes, exports, support access) need explicit high-trust permissions and audit events.

## ✨ Evaluation rules
1. Authenticate the user.
2. Resolve tenant membership.
3. Resolve applicable business/brand/property assignments.
4. Resolve role grants and custom permissions.
5. Check module entitlement/configuration.
6. Check resource-level relationship and record state.
7. Deny by default if any required scope or permission is missing.

A broader scope may grant access to descendants only where the role definition explicitly allows it. A property-level grant must never imply access to sibling properties.

## ✨ Administration
- Owners/admins can assign roles only within their authority.
- Users cannot grant permissions they do not possess or administer.
- Role changes, custom-role edits and membership revocations are audited.
- Preserve an understandable permission preview ("who can do what and where").
- Avoid role explosion; prefer reusable roles plus scoped grants.

## 👥 Resident and staff identities
A person may be a resident, staff member or operator user in different contexts. Keep identity separate from employment, tenancy/occupancy and access assignments. Do not assume a resident automatically receives staff or owner access.

## ⏳ Open design work
Exact permission keys, inheritance semantics, conflict resolution, temporary access, delegated administration, multi-factor requirements and emergency access remain to be specified before implementation.

## ✨ Related specifications
[Security and privacy](../SECURITY_PRIVACY.md) · [Data model](../DATA_MODEL.md) · [Architecture](../ARCHITECTURE.md)
