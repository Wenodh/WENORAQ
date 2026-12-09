# D18 — Complete Reports, Dashboards and Business Analytics

**Status:** Confirmed scope  
**Decision:** Role-based dashboards, trends, comparisons, configurable KPIs, drill-down, CSV/PDF exports, scheduled reports, forecasting, anomaly detection and recommendations.

## Alternatives considered
Basic reports; advanced dashboards; advanced plus forecasting.

## Selected direction and functional requirements
Business owner, brand manager, property manager, accountant, warden, department manager and resident views. Cover business, occupancy, residents, finance, food, workforce, maintenance, housekeeping, visitors, laundry, parking, community and utilities.

## Business rules and constraints
Every report/export is scope-authorised. KPI definitions are documented. Forecasts show assumptions, horizon and uncertainty. Begin with transparent statistics, not paid AI APIs.

## Architecture, data and security implications
Use consistent definitions and auditable source records; large exports may run asynchronously.

## Acceptance criteria
- The implemented product behaviour matches the selected direction.
- Authorization and tenant scope are enforced server-side wherever relevant.
- Historical and audit data are retained where the domain requires it.
- UI, API, background jobs and realtime behaviour remain consistent.
- Documentation and tests cover the decision before implementation is considered complete.

## Deferred / not approved
Exact KPI formulas, forecast models, scheduling limits and export retention.

## Governance
This document records product discovery, not proof of implementation. Recommendations and deferred items must not be treated as approved requirements. Update this document first if the decision changes, then update the decision index and dependent product/architecture documents.
