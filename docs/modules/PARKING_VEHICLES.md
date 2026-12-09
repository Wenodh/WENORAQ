# Parking and Vehicle Management

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/modules/PARKING_VEHICLES.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((Parking and Vehicle Management))
   "🧭 Scope"
   "✨ Vehicle categories"
   "🏡 Parking inventory"
   "✨ Allocation and reservations"
   "💳 Pricing"
   "✨ EV charging"
   "👥 Violations and access"
   "📊 Analytics"
```

**Scope selected:** Complete / advanced  
**Status:** Confirmed product scope; optional per brand/property.

## 🧭 Scope
Manage resident, visitor and staff vehicle records, parking inventory and allocations, visitor parking, pricing, reservations, violations and EV charging where a property supports it.

## ✨ Vehicle categories
Bike, scooter, car, bicycle, electric two-wheeler, electric car and custom types. Store only details required for identification and operational access; restrict registration/vehicle documents.

## 🏡 Parking inventory
Parking area, slot, vehicle class, size/access constraints, covered/open, EV charging availability and status. Prevent overlapping allocations and respect accessible/reserved spaces.

## ✨ Allocation and reservations
Assign spaces to residents/staff, temporary visitor parking, waitlists, date-bound reservations and release on checkout. Support multiple vehicles per resident only when property policy and capacity allow.

## 💳 Pricing
Monthly, daily, event-based or included-in-stay pricing; charges flow into finance. Pricing and vehicle limits are property-configurable.

## ✨ EV charging
Optional charger/slot inventory, session readings, energy usage and billing records. Hardware integrations are not required initially; manual readings are acceptable.

## 👥 Violations and access
Record unauthorised parking, obstruction, damage, notices and resolution. Barrier/ANPR/access integrations are future optional work and cannot depend on paid APIs under current policy.

## 📊 Analytics
Capacity/utilisation, allocation, revenue, violations, EV usage and visitor demand.

## ✨ Related modules
[Resident lifecycle](RESIDENT_LIFECYCLE.md) · [Finance](FINANCE.md) · [Visitor access](VISITOR_ACCESS.md) · [Infrastructure](INFRASTRUCTURE_AND_UTILITIES.md)
