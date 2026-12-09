# Maintenance Management

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/modules/MAINTENANCE.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((Maintenance Management))
   "✨ Request-to-resolution lifecycle"
   "🛠️ Reactive maintenance"
   "✨ Work management"
   "🛠️ Preventive maintenance"
   "✨ Vendor and spare parts"
   "✨ Verification and controls"
   "📊 Analytics"
   "🗄️ Data principles"
```

**Scope selected:** Complete / advanced  
**Status:** Confirmed product scope; not implemented.

## ✨ Request-to-resolution lifecycle
Request submitted → triage → categorisation/priority → assignment → in progress → waiting for parts/vendor/resident → completion → verification → closure. Reopen with reason where necessary.

## 🛠️ Reactive maintenance
Capture property/location/room/asset, requester, issue description, category, priority, safety impact, photos, access constraints and preferred availability. Residents should see appropriate status updates without internal notes.

## ✨ Work management
Assign internal staff or external vendors; track owner, SLA target, schedule, notes, labour, parts, expenses, attachments and status history. Separate resident-visible communication from internal work notes.

## 🛠️ Preventive maintenance
Recurring schedules by asset/category/time/runtime/reading. Generate work orders idempotently; support checklists, due dates, escalation and missed-maintenance reporting.

## ✨ Vendor and spare parts
Vendor directory, service agreements, quotes, purchase/parts usage and warranty claims. Inventory/spares can be introduced progressively; avoid building a full procurement ERP prematurely.

## ✨ Verification and controls
Requester/supervisor verification, evidence, cost approval and closure reason. High-value work and financial adjustments require appropriate approval permissions.

## 📊 Analytics
Request volume, response/resolution time, SLA attainment, recurring faults, cost by asset/property, downtime, vendor performance and preventive completion.

## 🗄️ Data principles
Link work orders to assets and locations; preserve asset service history. Expense records belong to the finance module. Use audit events for assignments, priority changes, approvals and closure.

## ✨ Related modules
[Infrastructure](INFRASTRUCTURE_AND_UTILITIES.md) · [Housekeeping](HOUSEKEEPING.md) · [Finance](FINANCE.md) · [Workforce](WORKFORCE.md)
