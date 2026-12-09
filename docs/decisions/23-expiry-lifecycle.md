# D23 — Subscription Expiry, Grace Period and Read-Only Lifecycle

**Status:** Confirmed

## Decision and alternatives
Active → expired/grace → read-only → reactivated. Cancellation has a separately defined lifecycle.

## Functional and business requirements
After expiry, a configurable grace period allows continued access. After grace, restrict operational writes but permit authorised historical viewing/export. Expiry never automatically deletes business data. Apply restrictions consistently to REST, GraphQL, WebSockets, jobs and file operations. Reactivation follows verified payment and is audited.

## Security, data and implementation implications
Implement this as a documented product requirement, not as proof that the feature exists. Keep authorization server-side, preserve audit history, apply tenant/scope isolation and use the same rules across web, mobile, APIs, background jobs and realtime paths where applicable. Do not introduce a paid or metered dependency; follow docs/FREE_ONLY_POLICY.md.

## Acceptance criteria
- Behaviour matches the selected direction and its explicit constraints.
- Relevant state changes are attributable and auditable.
- Tenant and role boundaries are tested where applicable.
- UI and backend enforcement agree; client-side hiding is never the only control.

## Deferred / not approved
Grace duration, reminders, read-only exceptions, cancellation effective date and retention.

## Change governance
If this decision changes, update this file first, then docs/decisions/README.md, docs/PRODUCT_DECISIONS.md and dependent specifications. Do not promote an open alternative or recommendation to confirmed without owner approval.
