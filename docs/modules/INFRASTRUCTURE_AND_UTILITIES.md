# Infrastructure and Utilities Management

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/modules/INFRASTRUCTURE_AND_UTILITIES.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((Infrastructure and Utilities Management))
   "✨ Objective"
   "✨ Asset catalogue"
   "✨ Asset register"
   "✨ Generator and backup power"
   "✨ Utilities"
   "🛠️ Inspections and maintenance"
   "📊 Reporting"
   "🗄️ Data integrity"
```

**Scope selected:** Complete  
**Status:** Confirmed product scope; not implemented.

## ✨ Objective
Provide an operational register of property infrastructure, equipment, utility consumption, inspections and maintenance history.

## ✨ Asset catalogue
Buildings, floors, rooms and common areas; generators; inverters, UPS, solar panels and batteries; electricity/water meters; pumps and plumbing; AC units, geysers, fans, TVs; lifts; networking equipment; kitchen/laundry equipment; gym equipment; fire and safety equipment; furniture, lockers and other maintainable assets.

## ✨ Asset register
Record asset identity/tag, category, make/model, serial number where useful, purchase/commission date, ownership/lease status, location, condition, warranty, supplier, documents, assigned property, service interval, expected life and disposal status. Avoid requiring serial numbers for low-value generic items.

## ✨ Generator and backup power
Capture generator type/fuel (diesel, petrol, gas or other), kVA/kW rating, location, areas/buildings supported, runtime, meter readings, fuel additions/consumption, service history, downtime and expenses. Model inverter/UPS/solar/battery systems with relevant capacity and service details.

## ✨ Utilities
Manual-first readings for electricity, water, gas and other utilities; meter identity, reading time, units, billing period, supplier, bill attachment, amount, payment status and property/area allocation. Support shared meters and documented allocation methods. IoT integrations are optional future work.

## 🛠️ Inspections and maintenance
Scheduled inspections, checklists, defects, work orders, vendors, parts, warranty claims, service history, downtime and verification link to the maintenance module.

## 📊 Reporting
Consumption and cost trends, generator runtime/fuel efficiency, utility spend, asset downtime, maintenance cost, warranty expiries and anomalies. Reports must distinguish actual readings from estimates and manual corrections.

## 🗄️ Data integrity
Use append-only readings with correction events rather than overwriting historical meter values. Store units explicitly; validate monotonic meters while allowing documented resets/replacements. Financial charges/expenses are recorded through the finance module.

## ✨ Phasing
Start with asset register, manual readings, utility bills and maintenance history. Add advanced analytics and hardware/IoT integrations only after operational need and zero-cost feasibility are demonstrated.

## ✨ Related modules
[Facilities catalogue](../FACILITIES_EQUIPMENT.md) · [Maintenance](MAINTENANCE.md) · [Finance](FINANCE.md) · [Reports](REPORTS_ANALYTICS.md)
