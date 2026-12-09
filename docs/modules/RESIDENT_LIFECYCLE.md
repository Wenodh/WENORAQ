# Resident Lifecycle Management

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/modules/RESIDENT_LIFECYCLE.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((Resident Lifecycle Management))
   "✨ Lifecycle"
   "✨ Enquiry and application"
   "✨ Booking and reservation"
   "✨ Check-in"
   "✨ Active stay"
   "✨ Transfer and renewal"
   "✨ Check-out"
   "✨ Special cases"
```

**Scope selected:** Complete  
**Status:** Confirmed product scope; not implemented.

## ✨ Lifecycle
Enquiry → application → booking/reservation → check-in → active resident → transfer/renewal → check-out → former resident.

Maintain dated status history rather than overwriting the lifecycle into a single current-state field.

## ✨ Enquiry and application
Capture source, requested property/room type, stay dates, preferences, contact details and follow-up history. Application review may include configurable questions and document requests. Minimise personal data; identity documents are optional and must not be collected by default.

## ✨ Booking and reservation
Support individual, group, walk-in and institutional bookings. Reserve capacity/bed for a defined period with expiry and cancellation rules. Prevent double allocation through database constraints/transactions. Track booking deposit/advance separately from rent and refundable security deposit.

## ✨ Check-in
Assign a specific available bed; record agreed rent, billing cycle, deposit, services, start date, emergency contact if necessary, agreement and checklist. Capture room/bed condition and inventory handover where applicable.

## ✨ Active stay
Resident profile and stay record are distinct. Support notices, complaints, food/laundry/parking entitlements, invoices, payments, visitors and resident community access according to property configuration and permissions.

## ✨ Transfer and renewal
Support room/bed changes within a property and transfers across properties. Preserve old and new allocation periods, pricing changes, approvals, deposit movement and effective dates. Renewal creates a new agreement/term or versioned extension, not a destructive edit.

## ✨ Check-out
Checklist, notice period, final charges, meter/utility adjustments, damage assessment, deductions, refundable balance and deposit settlement. Record approvals and evidence. Close occupancy while retaining lawful financial and operational history.

## ✨ Special cases
Group bookings, roommates, walk-ins, institution/corporate bookings, early check-in/late checkout, no-shows, cancellations, extensions, abandoned property and emergency relocation need explicit workflows.

## ✨ Occupancy invariants
- A bed cannot have overlapping active allocations.
- A room's capacity is derived from its valid beds/berths, not an arbitrary resident count.
- Historical allocation periods remain queryable.
- Transfers close one allocation and open another transactionally.
- Availability calculations account for holds, maintenance blocks and reservation expiry.

## 🔐 Privacy and access
Residents see their own records and explicitly shared household information only. Staff access is scope- and purpose-limited. Retention and deletion rules must preserve legally required financial records without retaining unnecessary personal data indefinitely.

## ✅ Acceptance outcomes
An operator can track an enquiry through departure, allocate beds without conflicts, transfer/renew residents and reconcile deposits while preserving a complete audit trail.

## ✨ Related modules
[Finance](FINANCE.md) · [Facilities](../FACILITIES_EQUIPMENT.md) · [Visitor access](VISITOR_ACCESS.md) · [Housekeeping](HOUSEKEEPING.md)
