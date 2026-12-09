# D26 — Complete Platform Super Admin Control

**Status:** Confirmed scope

## Decision and alternatives
Complete platform console: business lifecycle, subscriptions/payments/trials, global modules/features/languages, platform access, support, analytics, feature flags, configuration, audited tenant impersonation, security/incident management and tenant export/account lifecycle.

## Functional and business requirements
Apply least privilege. Impersonation must be explicit, time-bound, reason-required and attributable; it must not silently bypass authorization. High-risk actions require strong controls and immutable audit records. Keep platform identity separate from tenant roles.

## Security, data and implementation implications
Implement this as a documented product requirement, not as proof that the feature exists. Keep authorization server-side, preserve audit history, apply tenant/scope isolation and use the same rules across web, mobile, APIs, background jobs and realtime paths where applicable. Do not introduce a paid or metered dependency; follow docs/FREE_ONLY_POLICY.md.

## Acceptance criteria
- Behaviour matches the selected direction and its explicit constraints.
- Relevant state changes are attributable and auditable.
- Tenant and role boundaries are tested where applicable.
- UI and backend enforcement agree; client-side hiding is never the only control.

## Deferred / not approved
Admin role matrix, approval requirements, support SLA and incident playbooks.

## Change governance
If this decision changes, update this file first, then docs/decisions/README.md, docs/PRODUCT_DECISIONS.md and dependent specifications. Do not promote an open alternative or recommendation to confirmed without owner approval.
