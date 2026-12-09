# WENORAQ

**Where better living begins.**

WENORAQ is a documentation-first project for building a multi-tenant, white-label **Accommodation Operating System** for paying guest (PG) properties, student and working-professional hostels, and co-living operators.

The goal is to bring accommodation operations into one configurable platform: properties, rooms and beds, residents, food, payments, communication, complaints, cleaning, maintenance, staff, visitors, parking, laundry and resident community.

> **Project status:** Product discovery and foundation. This repository currently contains the product landing page and planning documents. No production application, backend, database, authentication, storage service or Android app has been implemented yet.

## Start here

- [Open the Next.js landing page](https://github.com/Wenodh/WENORAQ/tree/main/src/app)
- [Read the product vision](./docs/PRODUCT_VISION.md)
- [Read confirmed product and architecture decisions](./docs/PRODUCT_DECISIONS.md)
- [Read the agent/contributor instructions](./agent.md)
- [Read the full documentation index below](#detailed-documentation)

## Product direction

- **Brand:** WENORAQ
- **Tagline:** Where better living begins.
- **Category:** Accommodation Operating System
- **Initial market:** Hyderabad, India; designed to expand across India.
- **Customers:** PG, hostel and co-living owners/operators.
- **Ownership:** One business can operate multiple brands, each with multiple properties.
- **Users:** Platform administrators, business owners, brand/property managers, staff and residents.
- **Business model:** Monthly subscription paid by the accommodation business; exact pricing and capacity calculation are deferred.
- **Experience:** Responsive web portal and one shared Android app, using a common backend.
- **Branding:** White-label tenant/property branding, platform subdomains and verified customer-owned domains.

## Guiding principles

1. One shared platform with strict tenant, brand and property data isolation.
2. Configurable modules and workflows instead of separate applications for each accommodation type.
3. Bed-level occupancy and auditable operational and financial history.
4. Privacy-first collection and handling of resident information.
5. Strict zero-cost software/services policy; no paid plans, APIs, infrastructure, usage charges or hidden billing.
6. Modular monolith first; avoid premature microservices.
7. Model the physical property: buildings, floors, rooms, beds, lockers, kitchens, bathrooms, facilities and maintainable equipment.
8. Build and validate real operator workflows before committing to implementation details.
9. Keep application code portable across providers and deployment models.

## Confirmed technology direction

- Web: Next.js + React + TypeScript.
- Backend: separate NestJS modular monolith.
- Android: React Native + Expo + TypeScript.
- Database: PostgreSQL; Prisma is a candidate subject to licence/feature review.
- APIs: REST + GraphQL, sharing domain services and authorization.
- Realtime: NestJS WebSocket gateways with Socket.IO.
- UI: Tailwind CSS + shadcn/ui + WENORAQ-specific components.
- State: TanStack Query + Zustand; Redux Toolkit only where justified.
- Authentication: custom NestJS authentication module.
- File storage: provider-neutral StorageService; private local filesystem first, optional self-hosted object storage later.

These are documented directions, not implemented dependencies. Every library, licence, API, hosting, messaging, storage and build-service choice must pass the [mandatory free-only policy](docs/FREE_ONLY_POLICY.md).

## Detailed documentation

- [Product vision](docs/PRODUCT_VISION.md)
- [Confirmed product and architecture decisions](docs/PRODUCT_DECISIONS.md)
- [Product requirements (PRD)](docs/PRD.md)
- [System architecture](docs/ARCHITECTURE.md)
- [Domain data model](docs/DATA_MODEL.md)
- [File storage architecture](docs/FILE_STORAGE.md)
- [White-label and domain strategy](docs/WHITE_LABEL.md)
- [Security and privacy](docs/SECURITY_PRIVACY.md)
- [Subscription model and deferred pricing](docs/SUBSCRIPTIONS.md)
- [Roadmap and open decisions](docs/ROADMAP.md)
- [Facilities, rooms and equipment catalogue](docs/FACILITIES_EQUIPMENT.md)
- [Mandatory free/open-source technology policy](docs/FREE_ONLY_POLICY.md)
- [Agent and contributor instructions](agent.md)

## Repository structure

```text
WENORAQ/
├── src/app/                 # Next.js landing page
├── docs/                    # Product, architecture and operations specifications
├── agent.md                 # Repository-wide agent/contributor guidance
└── README.md
```

## Run the landing page

Requirements: Node.js 20.9 or newer.

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000. The landing page is a static product/brand introduction; operational features are not implemented yet.

## Development status

| Area | Status |
|---|---|
| Brand and product direction | Defined |
| Product scope and feature discovery | Documented; needs operator validation |
| Architecture and data principles | Documented direction; implementation pending |
| File storage design | Documented; no adapter implemented |
| Static landing page | Initial version |
| Operational web application | Not started |
| Backend and database | Not started |
| Authentication and file storage | Not started |
| Android application | Not started |
| Domain, trademark and legal clearance | Not verified |

## Important

WENORAQ is the selected working brand for this project. Domain ownership, trademark clearance and app-store name availability have not been established. Proposed domain examples must not be treated as registered or available.

---

*WENORAQ — One platform. Every stay.*
