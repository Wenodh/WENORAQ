# WENORAQ

**Where better living begins.**

WENORAQ is a documentation-first project for building a multi-tenant, white-label **Accommodation Operating System** for paying guest (PG) properties, student and working-professional hostels, and co-living operators.

The goal is to bring accommodation operations into one configurable platform: properties, rooms and beds, residents, food and mess, payments, communication, complaints, cleaning, maintenance, staff, visitors and resident services.

> **Project status:** Product discovery and foundation. This repository currently contains the product landing page and planning documents. No production application, backend, database or integrations have been implemented yet.

## Start here

- [Open the Next.js landing page](https://github.com/Wenodh/WENORAQ/tree/main/src/app)
- [Read the product vision](./docs/PRODUCT_VISION.md)
- [Read the full documentation index below](#detailed-documentation)

## Product direction

- **Brand:** WENORAQ
- **Tagline:** Where better living begins.
- **Category:** Accommodation Operating System
- **Initial market:** Hyderabad, India; designed to expand across India.
- **Customers:** PG, hostel and co-living owners/operators.
- **Users:** Platform administrators, owners, managers, wardens, staff and residents.
- **Business model:** Monthly subscription paid by the accommodation operator.
- **Experience:** Web + Android, with one shared Android app initially.
- **Branding:** White-label tenant branding, with platform subdomains and customer-owned custom domains.

## Guiding principles

1. One shared platform, with strict tenant and property data isolation.
2. Configurable modules and workflows instead of separate applications for each accommodation type.
3. Bed-level occupancy and auditable operational and financial history.
4. Privacy-first collection and handling of resident information.
5. Strictly free/open-source software and zero-cost services only; no paid plans, APIs, infrastructure, usage charges or hidden billing.
6. Start with a modular monolith; avoid premature microservices.
7. Model the physical property: buildings, floors, rooms, beds, lockers, kitchens, bathrooms, facilities and maintainable equipment.
8. Build and validate real operator workflows before committing to implementation details.

## Current scope

The initial product scope includes property and bed inventory, resident lifecycle, mess/food operations, payments and reminders, complaints, room cleaning, maintenance, staff tasks, announcements, parking, visitor management, laundry and other services, multilingual support and resident community features.

The MVP will prioritise the operational workflows needed to run a property. Advanced roommate compatibility and community features can follow after the core workflows are validated.

## Suggested technology direction

- Web: Next.js + TypeScript
- Android: React Native + Expo
- API: NestJS + TypeScript
- Data: PostgreSQL + Prisma
- Architecture: Modular monolith, shared packages and API contracts
- Tooling: pnpm + Turborepo, OpenAPI

These are proposed choices, not implemented dependencies. Every library, tool, API, hosting, messaging, storage, authentication and notification choice must comply with [the mandatory free-only policy](docs/FREE_ONLY_POLICY.md). No paid plan, metered usage, trial-to-paid service or hidden billing is allowed.

## Repository structure

```text
WENORAQ/
├── src/app/                 # Next.js landing page
├── README.md
└── docs/                     # Product, architecture and operations specifications
```

## Detailed documentation

The product plan is split into focused documents:

- [Product vision](docs/PRODUCT_VISION.md)
- [Product requirements (PRD)](docs/PRD.md)
- [System architecture](docs/ARCHITECTURE.md)
- [Domain data model](docs/DATA_MODEL.md)
- [White-label and domain strategy](docs/WHITE_LABEL.md)
- [Security and privacy](docs/SECURITY_PRIVACY.md)
- [Subscription model](docs/SUBSCRIPTIONS.md)
- [Roadmap and open decisions](docs/ROADMAP.md)
- [Facilities, rooms and equipment](docs/FACILITIES_EQUIPMENT.md)
- [Free-only technology policy](docs/FREE_ONLY_POLICY.md)
- [Facilities, rooms and equipment catalogue](docs/FACILITIES_EQUIPMENT.md)
- [Free/open-source technology policy](docs/FREE_ONLY_POLICY.md)

## Run the Next.js landing page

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
| Architecture and data principles | Proposed |
| MVP priorities and roadmap | Proposed |
| Static landing page | Initial version |
| UI application | Not started |
| Backend and database | Not started |
| Android application | Not started |
| Domain, trademark and legal clearance | Not verified |

## Important

WENORAQ is the selected working brand for this project. Domain ownership, trademark clearance and app-store name availability have not been established. Proposed domain examples in the documentation must not be treated as registered or available.

---

*WENORAQ — One platform. Every stay.*
