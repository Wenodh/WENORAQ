# D07 — Complete Infrastructure and Utilities Management

**Status:** Confirmed scope  
**Decision:** Complete asset, maintenance, inspection, utility measurement and operating-cost management.

## Alternatives considered
Asset register only; asset register plus maintenance; full utilities.

## Selected direction and functional requirements
Assets include generators, inverters, UPS, solar, batteries, meters, pumps, AC, geysers, fans, TVs and gym equipment. Capture generator kVA/kW, fuel, location, supported areas, runtime, readings, service records and expenses. Manual readings first; IoT later.

## Business rules and constraints
Asset history survives location changes. Readings are timestamped and corrections audited. Bills, readings and payments are separate. Preventive maintenance can use calendar or runtime thresholds.

## Architecture, data and security implications
Model assets, categories, locations, readings, inspections, warranties, service events, meters, bills and expenses.

## Acceptance criteria
- The implemented product behaviour matches the selected direction.
- Authorization and tenant scope are enforced server-side wherever relevant.
- Historical and audit data are retained where the domain requires it.
- UI, API, background jobs and realtime behaviour remain consistent.
- Documentation and tests cover the decision before implementation is considered complete.

## Deferred / not approved
IoT protocols, hardware vendors, automated ingestion and allocation rules. See FACILITIES_EQUIPMENT.md.

## Governance
This document records product discovery, not proof of implementation. Recommendations and deferred items must not be treated as approved requirements. Update this document first if the decision changes, then update the decision index and dependent product/architecture documents.
