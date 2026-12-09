# Workforce Management

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/modules/WORKFORCE.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((Workforce Management))
   "✨ Objective"
   "✨ Staff records"
   "✨ Multi-property assignments"
   "✨ Attendance and shifts"
   "✨ Tasks and performance"
   "✨ Salary records"
   "✨ Explicit exclusions"
   "🗄️ Data controls"
```

**Scope selected:** Complete  
**Status:** Confirmed product scope; not implemented.

## ✨ Objective
Coordinate property staff, assignments, attendance, shifts, leave and operational tasks across a multi-property business.

## ✨ Staff records
Staff profile, contact and emergency details where needed, employment/contract status, joining/exit dates, job title, documents, skills and reporting relationships. Minimise sensitive data and apply restricted access to employment documents.

## ✨ Multi-property assignments
A staff member may work at multiple properties with explicit dates, responsibilities, supervisor and scope. Assignment does not automatically grant application permissions; access grants remain separate.

## ✨ Attendance and shifts
Manual attendance initially; configurable shifts, rosters, check-in/out, exceptions, overtime and leave. Hardware/biometric integrations are not required for initial delivery. Track corrections with reasons and approvals.

## ✨ Tasks and performance
Assign operational tasks linked to maintenance, housekeeping, kitchen, visitor desk or property operations. Track completion, verification, workload and service-level outcomes. Performance metrics should be contextual and auditable, not opaque employee scoring.

## ✨ Salary records
Store salary structure/records and perform basic payroll calculations, allowances, deductions and overtime estimates as an operational aid. Access is restricted to authorised HR/finance roles.

## ✨ Explicit exclusions
No statutory payroll compliance, tax filing, statutory deductions assurance, bank salary disbursement or replacement for a qualified payroll provider in initial scope.

## 🗄️ Data controls
Employment data is confidential. Separate staff identity, employment record, attendance, salary and system-user access. Audit sensitive reads/changes and apply retention policies.

## ✨ Phasing
Start with staff directory, assignments, shifts, attendance and tasks. Add leave, salary calculations and advanced analytics after workflow validation.

## ✨ Related modules
[Housekeeping](HOUSEKEEPING.md) · [Maintenance](MAINTENANCE.md) · [Food](FOOD_AND_MESS.md) · [Finance](FINANCE.md)
