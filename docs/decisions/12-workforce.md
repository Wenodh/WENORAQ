# D12 — Complete Workforce Management

**Status:** Confirmed scope  
**Decision:** Staff profiles, employment, multi-property assignments, attendance, shifts, leave, tasks, salary records, payroll calculations, overtime, performance, documents and analytics.

## Alternatives considered
Staff directory; directory plus attendance; full workforce operations.

## Selected direction and functional requirements
Staff can be assigned across properties with effective dates. Attendance corrections and leave approvals are audited. Salary data is restricted. Employment history is retained.

## Business rules and constraints
Initial scope excludes statutory payroll compliance, tax filing, statutory returns and bank salary disbursement. Payroll calculations are operational estimates, not statutory filing.

## Architecture, data and security implications
Separate staff profile, employment, assignment, shift, attendance, leave, task, compensation and payroll period.

## Acceptance criteria
- The implemented product behaviour matches the selected direction.
- Authorization and tenant scope are enforced server-side wherever relevant.
- Historical and audit data are retained where the domain requires it.
- UI, API, background jobs and realtime behaviour remain consistent.
- Documentation and tests cover the decision before implementation is considered complete.

## Deferred / not approved
Biometric attendance, statutory rules, payslip legal requirements and payroll integrations.

## Governance
This document records product discovery, not proof of implementation. Recommendations and deferred items must not be treated as approved requirements. Update this document first if the decision changes, then update the decision index and dependent product/architecture documents.
