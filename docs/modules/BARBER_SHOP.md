# Barber shop operations

## Product goal

Help an independent barber shop owner run daily operations from one mobile-friendly workspace. The initial release optimises for one shop and a small team; multi-location workflows remain later scope.

## Core entities

- **Service:** name, optional description, duration in minutes, price in paise, active/inactive state.
- **Staff member:** display name, optional phone, active/inactive state.
- **Customer:** tenant-scoped phone identity, name and visit history.
- **Appointment:** customer, service, staff member, time range, price snapshot and lifecycle status.

All reads and writes must be scoped to the authenticated tenant. Never trust a tenant ID from a body; use the validated tenant context/header established by the API guards.

## Service and team management

- New barber shops receive an editable starter menu: Classic Haircut (₹250 / 30 min), Beard Trim (₹150 / 20 min), Haircut + Beard (₹350 / 45 min), Hair Wash (₹120 / 15 min), and Hair Colour (₹900 / 60 min). These are illustrative defaults, not recommended market prices; owners should adjust them before taking bookings.
- Owners can create, edit and deactivate/reactivate services.
- Duration is constrained to 5–480 minutes; prices are integer paise to avoid floating-point currency errors.
- Owners can create, edit and deactivate/reactivate staff members.
- Deactivation is a soft state change. Historical appointments remain linked to the original service/staff record.
- Inactive services and staff cannot be selected for new bookings.
- Existing appointments remain visible after deactivation.
- Do not hard-delete records referenced by appointment history.

## Appointment workflow

1. Select an active service and staff member.
2. Capture customer name and phone; normalise phone and upsert the customer within the tenant.
3. Choose a future start time. End time and price are derived from the selected service.
4. Reject overlapping active appointments for the same staff member using a serializable transaction.
5. Allow scheduled → confirmed → completed, plus cancellation and no-show outcomes.
6. Preserve the price snapshot on the appointment even if the service price changes later.

## Walk-in checkout and receipts

- Walk-in sales do not create fake appointments or reserve a staff time slot.
- A sale contains service lines, quantities, optional staff attribution, and an optional customer name/phone pair.
- Service name and unit price are snapshotted at checkout; later catalogue edits do not rewrite historical receipts.
- Only active services and staff from the current tenant can be selected.
- Cash, UPI and card are recorded as manually collected tender types; no payment gateway is called.
- Checkout, line items and receipt number are persisted together. A sale is considered paid at creation; refunds and partial payments are deferred.
- Receipt details can be printed from the browser.
- Daily revenue includes completed appointments plus paid walk-in sales, without counting appointments as walk-ins.

## Customer history and appointment payments

- Customers are identified by normalized phone number within a tenant; customer records are never shared across shops.
- Walk-in checkout links the receipt to the customer when both name and phone are supplied.
- Customer directory shows appointment and walk-in visit counts; customer history combines both timelines and displays recorded payments.
- Appointment payment capture records the full snapshotted appointment price using cash, UPI or card, with a unique receipt number.
- A cancelled or no-show appointment cannot be paid; duplicate appointment payments are rejected.
- Daily revenue counts recorded appointment payments plus walk-in receipts. Completed but unpaid appointments are not treated as collected revenue.
- Daily reconciliation can be viewed for a selected India-local calendar day, with appointment/walk-in collections, cash/UPI/card tender totals, and expense entries.
- Expenses are tenant-scoped records with category, description, amount in paise, payment method and incurred date. Net cash movement is collections less recorded expenses; it is not accounting profit.
- Partial payments, refunds and split tender remain deferred.

## MVP delivery order

1. Shop overview, service/team catalogue and appointment lifecycle.
2. Service/team create, edit and deactivate (current implementation).
3. Walk-in checkout and payment recording.
4. Customer directory and repeat-visit history.
5. Daily collection reconciliation and basic expenses (implemented in this delivery).
6. Owner onboarding creates an editable starter service menu, assigns the creator the business-owner permission, and opens the new shop dashboard directly.

## Explicitly deferred

WhatsApp automation, loyalty points, inventory, payroll, advanced staff shifts, multi-location reporting, online customer self-booking and paid payment-gateway integrations. Add these only after pilot evidence supports them.

## First-run checklist and pilot feedback

- The owner dashboard derives a four-step setup checklist from live service, staff, appointment, walk-in and payment records; it does not store duplicate operational state.
- Checklist steps link directly to the relevant setup or daily-workflow section.
- Owners can submit a 1–5 experience rating, a category and an optional note from the dashboard.
- Feedback is stored as a tenant-scoped audit event (`BARBER_SHOP_FEEDBACK_SUBMITTED`) in the existing WENORAQ audit log; no customer PII or payment data is requested.
- Feedback is not exposed to other tenants through the shop API.

## Pilot success criteria

- A shop owner can configure services and staff without developer assistance.
- Booking conflicts are prevented.
- Appointment completion and payment are traceable.
- A day’s sales can be reconciled against cash, UPI and card collections.
- Initial shop setup takes less than 15 minutes.
