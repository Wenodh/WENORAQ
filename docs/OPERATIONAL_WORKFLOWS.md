# WENORAQ — Operational Workflows and Exception Handling

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** | 📘 `docs/OPERATIONAL_WORKFLOWS.md`
>
> [!TIP]
> This document captures cross-module scenarios. The owning module remains authoritative for detailed field definitions and permissions.

### 🗺️ Visual guide
```mermaid
mindmap
  root((Operations))
    Resident lifecycle
    Bed and room inventory
    Finance
    Staff and approvals
    Property incidents
    Closure and handover
    Exception recovery
```

**Status:** Workflow catalogue and design checklist. Individual policies and numeric thresholds require operator validation.

## 1. Workflow design rules

Every workflow must define trigger, actor, scope, preconditions, state transitions, permissions, side effects, notifications, audit events, failure recovery and completion criteria. Prefer explicit state machines over loosely related booleans. Record business timezone and effective dates. A UI button is not a workflow guarantee; enforce rules in domain services and database constraints.

## 2. Resident enquiry to checkout

Cover enquiry, application, booking, deposit, assignment, check-in, active stay, renewal, transfer, checkout, refund and former-resident access. Define what happens when a resident arrives early, arrives late, does not show, changes plan, extends, leaves early, disputes deductions or checks out with unpaid dues. Keep resident identity, tenant-local profile and each stay distinct.

## 3. Bed and room allocation

Prevent overlapping active bed assignments under concurrency. A bed may be available, reserved, occupied, blocked or under maintenance, but status must be derived consistently from assignments and maintenance restrictions. Define reservation expiry, no-show release, temporary bed moves, group allocation, gender/property policy constraints where lawfully applicable, accessible-room requirements and room capacity changes.

A transfer should close the old assignment and create a new one with effective timestamps; never rewrite historical occupancy. If two staff attempt the same bed, one operation must fail cleanly and show the current availability.

## 4. Rent, invoices and payments

Define billing cycles, due dates, proration, grace periods, late fees (if enabled), partial payment, advance, deposit, refund, discount, waiver, adjustment, chargeback/dispute and payment allocation. Distinguish a payment record from its allocation. Repeated payment submission must be idempotent. Corrections use reversals/adjustments, not destructive edits. Manual UPI/bank records must be labelled as operator-entered until reconciled.

## 5. Checkout and deposit settlement

Create a checkout statement with rent/add-ons through the agreed effective date, unpaid balances, damage/utility deductions with evidence, deposit held, refund due and approval history. Support resident acknowledgement or dispute. Do not silently treat a disputed deduction as accepted. Define refund approval limits and status independently from checkout completion.

## 6. Maintenance and safety incidents

Distinguish routine maintenance, urgent failures and safety incidents. Define triage, escalation, affected-room/bed blocking, vendor assignment, temporary relocation, resident notification, work completion, verification and reopening. Record timeline and evidence with restricted access. Avoid exposing sensitive incident details through broad announcements.

## 7. Food and mess exceptions

Cover meal entitlement changes, guest meals, missed meals, kitchen closure, menu substitutions, dietary/allergy notes, stock shortage, wastage and refund/credit policy. Never infer medical dietary needs; capture only information the resident voluntarily provides and restrict access.

## 8. Staff, attendance and handover

Define shift assignment, missed punch correction, leave conflict, overtime approval, task reassignment, staff exit and access revocation. Handover should list unresolved complaints, visitors still onsite, maintenance issues, cash/payment reconciliation tasks and emergency conditions without exposing unrelated resident data.

## 9. Visitor and access exceptions

Cover unapproved visitor, resident unavailable, overnight request, delivery, denied entry, visitor not checked out, emergency evacuation and offline reception. Define how manual registers are reconciled when connectivity returns and who may correct entries. Avoid using QR codes as the only access control.

## 10. Property closure and emergency relocation

Define temporary closure, utility outage, water/power failure, fire/flood/structural concern and evacuation. Identify authorised decision makers, resident contact method, occupancy snapshot, temporary room transfer, essential records and reopening checks. Emergency processes require property-specific procedures and local professional review.

## 11. Concurrency and consistency

Use database constraints and transactions for scarce resources (beds, parking slots, reservations) and financial state transitions. Use optimistic concurrency/version checks for edits where appropriate. Use idempotency keys for retryable commands. Background jobs must tolerate duplicate execution and out-of-order delivery.

## 12. Workflow acceptance template

For each scenario document:
- Happy path and alternative paths.
- Invalid transitions and permission denial.
- Concurrent action behaviour.
- Retry, timeout and partial failure.
- Notifications and audit events.
- Data retention and privacy.
- API and UI acceptance tests.
- Recovery and reconciliation procedure.

## 13. Open decisions

Operator-specific policies include reservation expiry, no-show handling, billing cut-off, late fee policy, deposit settlement timeline, refund approval thresholds, emergency communication and offline reconciliation. Do not hard-code these as universal rules.
