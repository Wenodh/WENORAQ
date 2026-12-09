# WENORAQ — Domain Data Model

**Status:** Conceptual model, not a Prisma schema or migration.

## Core hierarchy
Platform → Tenant → Tenant memberships, subscription, domains and branding → Properties → Buildings → Floors → Rooms → Beds. Operational records attach to the appropriate tenant and property scope.

## Proposed entities
- Identity/tenancy: users, tenants, tenant_memberships, roles, permissions, role_permissions, membership_roles, property_memberships, invitations.
- Subscription/branding: plans, subscriptions, subscription_entitlements, tenant_domains, tenant_branding, properties, property_branding, tenant_module_settings.
- Inventory/residents: buildings, floors, rooms, beds, residents, resident_contacts, occupancy_assignments, check_in_events, check_out_events, room_transfer_events.
- Finance: billing_accounts, charge_definitions, invoices, invoice_lines, payment_records, payment_allocations, financial_adjustments, refund_records, financial_audit_events.
- Operations: meal_menus, meal_slots, meal_preferences, meal_attendance, announcements, conversations, messages, complaints, maintenance_assets, maintenance_requests, maintenance_assignments, maintenance_expenses, cleaning_schedules, cleaning_tasks, cleaning_checklists, cleaning_feedback, staff_tasks, visitor_logs, parking_slots, parking_allocations, service_catalogue, service_requests, audit_logs, notification_outbox.

## Non-negotiable data rules

### Tenant integrity
Tenant-owned tables carry tenant_id or have an explicitly protected tenant-owned parent. Unique keys include tenant scope where appropriate. Foreign keys must prevent cross-tenant relationships. Privileged cross-tenant actions are explicit and audited.

### Bed occupancy
Bed states: Available, Reserved, Occupied, Maintenance and Blocked. Prevent overlapping active assignments using database constraints where feasible plus transactional application logic. Room transfer closes the prior assignment and creates a new one atomically. Preserve history.

### Money
Store INR as integer paise, never floating point. Keep currency explicit. Financial events are auditable. Corrections use adjustment/reversal records. Payment references need uniqueness and idempotency. A payment record and its invoice allocation are distinct.

### Time
Store instants in UTC using timestamptz. Keep property timezone as an IANA timezone; initial default is Asia/Kolkata. Define billing dates and local business dates explicitly.

### User-generated content
Preserve original messages. Store optional translations separately with language/provenance. Keep private complaints separate from public room discussions and enforce visibility in every query.

### Food and housekeeping
Enforce one valid meal preference per eligible resident/slot/date. Store cleaning schedule, task occurrence, assignment, checklist and feedback separately. Support daily, weekly, on-request and checkout cleaning, including pause/skip preferences.

## Suggested implementation sequence
1. Tenant, user, membership and role.
2. Property and property membership.
3. Building, floor, room and bed.
4. Resident and occupancy assignment.
5. Audit foundation.
6. Billing account, invoice, payment and allocation.
7. Operational modules.

Validate workflows before generating a large first migration.