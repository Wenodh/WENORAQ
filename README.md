# WENORAQ

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `README.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((WENORAQ))
   "✨ Start here"
   "✨ Product direction"
   "🏗️ Confirmed technology direction"
   "📁 Documentation map"
   "🧭 Decisions"
   "✨ Product modules"
   "✨ Cross-cutting specifications"
   "✨ Repository structure"
```

**Where better living begins.**

WENORAQ is a documentation-first project for a multi-tenant, white-label **Accommodation Operating System** for PGs, student and working-professional hostels, and co-living operators.

> **Status:** Product discovery and foundation. This repository currently contains a product landing page and planning documents. No production operational application, backend, database, authentication, storage service or Android app has been implemented.

## ✨ Start here
- [Product vision](docs/PRODUCT_VISION.md)
- [Product decision register](docs/PRODUCT_DECISIONS.md) — concise index and decision status
- [Detailed decisions](docs/decisions/README.md) — one in-depth document per major decision
- [Module specifications](docs/modules/README.md) — separate detailed document for each product module
- [Agent instructions](agent.md) — short contributor/AI-agent entry point; read linked docs as needed
- [Free-only policy](docs/FREE_ONLY_POLICY.md) — mandatory zero-cost constraint
- [Internationalization and localization](docs/modules/INTERNATIONALIZATION.md)
- [Documentation audit](docs/DOCUMENTATION_AUDIT.md) — findings and remaining gaps

## ✨ Product direction
- **Brand:** WENORAQ
- **Tagline:** Where better living begins.
- **Category:** Accommodation Operating System
- **Initial market:** Hyderabad, India; designed for expansion across India.
- **Customers:** PG, hostel and co-living owners/operators.
- **Ownership:** One business can operate multiple brands, each with multiple properties.
- **Business model:** Monthly subscription paid by the business/tenant. Pricing and billable capacity calculation are deferred.
- **Experience:** Responsive web application and one shared Android app using common backend APIs.
- **Branding:** White-label tenant/property experience, platform subdomains and verified customer-owned domains.

## 🏗️ Confirmed technology direction
- Web: Next.js + React + TypeScript.
- Backend: NestJS modular monolith.
- Android: React Native + Expo + TypeScript.
- Database: PostgreSQL; Prisma is a candidate subject to current licence/feature review.
- APIs: REST + GraphQL hybrid, sharing domain services and authorization.
- Realtime: NestJS WebSocket gateways with Socket.IO.
- UI: Tailwind CSS + shadcn/ui + WENORAQ-specific components.
- State: TanStack Query + Zustand; Redux Toolkit only where justified.
- Authentication: custom NestJS authentication module.
- Files: provider-neutral StorageService, private local filesystem first, optional self-hosted object storage later.

These are documented directions, not implemented dependencies. All technology choices must pass [FREE_ONLY_POLICY.md](docs/FREE_ONLY_POLICY.md).

## 📁 Documentation map

### 🧭 Decisions
See [docs/decisions/README.md](docs/decisions/README.md) for detailed records of:
1. Business, brand and property ownership.
2. User access, roles and permissions.
3. Hierarchical module configuration and entitlements.
4. Language and localization.
5. Tenant isolation and deployment model.
6. Application architecture and technology direction.
7. Authentication, API and realtime.
8. Platform Super Administration.

### ✨ Product modules
See [docs/modules/README.md](docs/modules/README.md) for separate specifications covering:
- Food and mess
- Infrastructure and utilities
- Resident lifecycle
- Internationalization and localization
- Financial management
- Communication and notifications
- Maintenance
- Workforce
- Housekeeping
- Visitor and access management
- Laundry
- Parking and vehicles
- Resident community and engagement
- Reports and analytics

### ✨ Cross-cutting specifications
- [Product vision](docs/PRODUCT_VISION.md)
- [Product requirements (PRD)](docs/PRD.md)
- [System architecture](docs/ARCHITECTURE.md)
- [Domain data model](docs/DATA_MODEL.md)
- [File storage](docs/FILE_STORAGE.md)
- [White label and domains](docs/WHITE_LABEL.md)
- [Security and privacy](docs/SECURITY_PRIVACY.md)
- [Subscriptions and deferred pricing](docs/SUBSCRIPTIONS.md)
- [Roadmap](docs/ROADMAP.md)
- [Facilities, rooms and equipment](docs/FACILITIES_EQUIPMENT.md)
- [Mandatory free-only technology policy](docs/FREE_ONLY_POLICY.md)

### 🛠️ Operational and engineering standards
- [Data import, migration and portability](docs/DATA_IMPORT_MIGRATION.md)
- [Backup, restore and disaster recovery](docs/BACKUP_DISASTER_RECOVERY.md)
- [Audit trails and activity history](docs/AUDIT_ACTIVITY_LOGGING.md)
- [Customer lifecycle and success](docs/CUSTOMER_LIFECYCLE.md)
- [Operational workflows and exception handling](docs/OPERATIONAL_WORKFLOWS.md)
- [Testing and quality strategy](docs/TESTING_QUALITY_STRATEGY.md)
- [Observability and incident management](docs/OBSERVABILITY_INCIDENTS.md)
- [Accessibility and offline behaviour](docs/ACCESSIBILITY_OFFLINE.md)
- [Release, deployment and change management](docs/RELEASE_DEPLOYMENT.md)
- [SaaS operations, limits and governance](docs/SAAS_OPERATIONS.md)

## ✨ Repository structure
```text
WENORAQ/
├── src/app/                 # Next.js landing page
├── docs/
│   ├── decisions/           # One detailed document per major decision
│   ├── modules/             # One detailed document per product module
│   └── *.md                 # Cross-cutting product/technical specifications
├── agent.md                 # Concise agent/contributor instructions
└── README.md
```

## ✨ Run the landing page
Requirements: Node.js 20.9 or newer.
```bash
pnpm install
pnpm dev
``
Open http://localhost:3000. This is a static product/brand introduction; operational features are not implemented.

## 🧭 Development status
| Area | Status |
|---|---|
| Brand and product direction | Defined |
| Major product decisions | Documented in separate decision files |
| Product modules | Detailed initial specifications documented |
| Architecture and data principles | Documented direction; implementation pending |
| Static landing page | Initial version |
| Operational web application | Not started |
| Backend and database | Not started |
| Authentication and file storage | Not started |
| Android application | Not started |
| Domain, trademark and legal clearance | Not verified |

## ✨ Important
WENORAQ is the selected working brand. Domain ownership, trademark clearance and app-store name availability have not been established. Proposed domain examples must not be treated as registered or available.

---
*WENORAQ — One platform. Every stay.*
