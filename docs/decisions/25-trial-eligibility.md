# D25 — Free-Trial Eligibility

**Status:** Deferred — no option selected

## Decision and alternatives
Preserve: once per business; once per brand; once per property; or platform-admin controlled.

## Functional and business requirements
Record trial history and eligibility checks. Manual exceptions require a reason and audit. Do not grant repeat trials automatically when a brand/property is added. Avoid collecting unnecessary personal data for fraud prevention.

## Security, data and implementation implications
Implement this as a documented product requirement, not as proof that the feature exists. Keep authorization server-side, preserve audit history, apply tenant/scope isolation and use the same rules across web, mobile, APIs, background jobs and realtime paths where applicable. Do not introduce a paid or metered dependency; follow docs/FREE_ONLY_POLICY.md.

## Acceptance criteria
- Behaviour matches the selected direction and its explicit constraints.
- Relevant state changes are attributable and auditable.
- Tenant and role boundaries are tested where applicable.
- UI and backend enforcement agree; client-side hiding is never the only control.

## Deferred / not approved
Eligibility unit, identity matching, cooling-off, repeat-trial policy and override authority.

## Change governance
If this decision changes, update this file first, then docs/decisions/README.md, docs/PRODUCT_DECISIONS.md and dependent specifications. Do not promote an open alternative or recommendation to confirmed without owner approval.
