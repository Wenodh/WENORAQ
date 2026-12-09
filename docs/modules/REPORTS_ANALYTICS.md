# Reports and Analytics

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/modules/REPORTS_ANALYTICS.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((Reports and Analytics))
   "✨ Objective"
   "🧭 Dashboard scopes"
   "📊 Reporting capabilities"
   "🗄️ Data correctness"
   "🔐 Access and privacy"
   "✨ Performance"
   "✅ Acceptance outcomes"
   "✨ Related modules"
```

**Scope selected:** Complete  
**Status:** Confirmed product scope; implementation and KPI definitions pending.

## ✨ Objective
Provide trustworthy operational and financial visibility at business, brand and property levels, with dashboards tailored to each authorised role.

## 🧭 Dashboard scopes
- Platform Super Admin: platform health, tenant lifecycle, adoption and support operations.
- Business Owner/Admin: consolidated business performance, brand/property comparison, occupancy, revenue, collections, expenses and operational risks.
- Brand Manager: brand portfolio performance and property comparisons.
- Property Manager/Warden: occupancy, arrivals/departures, collections, complaints, maintenance, housekeeping, visitors and staff operations.
- Accountant: invoices, collections, outstanding balances, expenses, refunds, deposits and reconciliation.
- Department roles: relevant food, maintenance, housekeeping, laundry, workforce or parking metrics.
- Resident: personal stay, invoices/payments, service requests and relevant community activity.

## 📊 Reporting capabilities
Role-based dashboards, cross-business/brand/property comparisons, historical trends, configurable KPIs, drill-downs, filters, exports, scheduled reports, forecasting, anomaly detection and recommendations.

## 🗄️ Data correctness
- Every metric must have a documented definition, time basis, inclusion/exclusion rules and source entities.
- Distinguish occupancy capacity, occupied beds, reserved beds, blocked beds and available beds.
- Distinguish billed revenue, collected cash, refundable deposits, advances and outstanding receivables.
- Use property-local reporting periods and timezone boundaries.
- Reconcile aggregates to source transactions.
- Mark estimates, forecasts and anomaly signals as such; never present them as facts.

## 🔐 Access and privacy
Apply the same tenant/brand/property/module/role checks to dashboards, drill-downs, exports and scheduled reports. Aggregation is not permission to reveal sensitive small groups or private records. Audit sensitive exports.

## ✨ Performance
Start with indexed transactional queries and carefully defined summary views. Introduce materialised views or background aggregation only when measured load justifies it. Avoid premature data warehouse or paid analytics service dependencies.

## ✅ Acceptance outcomes
An authorised owner can compare properties; a property manager sees actionable daily operations; an accountant reconciles finance; a resident sees only personal information. Exported results match on-screen filters and permission scope.

## ✨ Related modules
[Finance](FINANCE.md) · [Resident lifecycle](RESIDENT_LIFECYCLE.md) · [Architecture](../ARCHITECTURE.md) · [Security](../SECURITY_PRIVACY.md)
