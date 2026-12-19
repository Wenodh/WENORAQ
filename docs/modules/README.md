# WENORAQ — Module Specifications

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/modules/README.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

Each file below is the detailed product specification for one capability. The root [decision register](../PRODUCT_DECISIONS.md) records which scopes were explicitly selected. A complete scope is not a promise that every capability ships in the MVP.

| Module | Scope | Specification |
|---|---|---|
| Barber shop operations | MVP implementation in progress | [BARBER_SHOP.md](BARBER_SHOP.md) |\n| Internationalization and localization | D06 confirmed product model; technical implementation proposed | [INTERNATIONALIZATION.md](INTERNATIONALIZATION.md) |
| Resident management, global identity and references | Confirmed direction; detailed parameters partly open | [RESIDENT_MANAGEMENT_AND_IDENTITY.md](RESIDENT_MANAGEMENT_AND_IDENTITY.md) |
| Food and mess | Complete | [FOOD_AND_MESS.md](FOOD_AND_MESS.md) |
| Infrastructure and utilities | Complete | [INFRASTRUCTURE_AND_UTILITIES.md](INFRASTRUCTURE_AND_UTILITIES.md) |
| Resident lifecycle | Complete | [RESIDENT_LIFECYCLE.md](RESIDENT_LIFECYCLE.md) |
| Financial management | Complete | [FINANCE.md](FINANCE.md) |
| Communication and notifications | Advanced | [COMMUNICATIONS.md](COMMUNICATIONS.md) |
| Maintenance | Complete / advanced | [MAINTENANCE.md](MAINTENANCE.md) |
| Workforce | Complete | [WORKFORCE.md](WORKFORCE.md) |
| Housekeeping | Complete | [HOUSEKEEPING.md](HOUSEKEEPING.md) |
| Visitor and access management | Complete | [VISITOR_ACCESS.md](VISITOR_ACCESS.md) |
| Laundry | Complete / advanced; optional per property | [LAUNDRY.md](LAUNDRY.md) |
| Parking and vehicles | Complete / advanced; optional per property | [PARKING_VEHICLES.md](PARKING_VEHICLES.md) |
| Resident community and engagement | Complete | [RESIDENT_COMMUNITY.md](RESIDENT_COMMUNITY.md) |
| Reports and analytics | Complete | [REPORTS_ANALYTICS.md](REPORTS_ANALYTICS.md) |

Cross-cutting specifications: [Facilities and equipment](../FACILITIES_EQUIPMENT.md), [Data model](../DATA_MODEL.md), [Architecture](../ARCHITECTURE.md), [Security and privacy](../SECURITY_PRIVACY.md), [File storage](../FILE_STORAGE.md), [Free-only policy](../FREE_ONLY_POLICY.md).

## 🛠️ Operational and engineering standards

These documents apply across product modules and should be consulted when designing implementation, operations or launch readiness.

| Standard | Purpose | Specification |
|---|---|---|
| Data import and migration | Customer onboarding, validation, reconciliation and portability | [DATA_IMPORT_MIGRATION.md](../DATA_IMPORT_MIGRATION.md) |
| Backup and disaster recovery | Data protection, restore drills and recovery objectives | [BACKUP_DISASTER_RECOVERY.md](../BACKUP_DISASTER_RECOVERY.md) |
| Audit and activity history | Accountability, financial traceability and privileged actions | [AUDIT_ACTIVITY_LOGGING.md](../AUDIT_ACTIVITY_LOGGING.md) |
| Customer lifecycle | Setup, activation, support, renewal and offboarding | [CUSTOMER_LIFECYCLE.md](../CUSTOMER_LIFECYCLE.md) |
| Operational workflows | Cross-module scenarios, exceptions and concurrency | [OPERATIONAL_WORKFLOWS.md](../OPERATIONAL_WORKFLOWS.md) |
| Testing and quality | Security, domain, integration, E2E and release gates | [TESTING_QUALITY_STRATEGY.md](../TESTING_QUALITY_STRATEGY.md) |
| Observability and incidents | Telemetry, alerts, incident response and postmortems | [OBSERVABILITY_INCIDENTS.md](../OBSERVABILITY_INCIDENTS.md) |
| Accessibility and offline | Inclusive UX, network loss and safe sync behaviour | [ACCESSIBILITY_OFFLINE.md](../ACCESSIBILITY_OFFLINE.md) |
| Release and deployment | CI, migrations, rollout, rollback and release communication | [RELEASE_DEPLOYMENT.md](../RELEASE_DEPLOYMENT.md) |
| SaaS operations | Entitlements, quotas, support governance and abuse prevention | [SAAS_OPERATIONS.md](../SAAS_OPERATIONS.md) |
