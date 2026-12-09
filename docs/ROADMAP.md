# WENORAQ — Roadmap and Decisions

**Status:** Indicative roadmap, not a delivery commitment.

## Phase 0 — Discovery and foundation
Interview PG, hostel and co-living operators; observe check-in, allocation, rent, food and complaint workflows; validate the smallest useful pilot; confirm domain/trademark/legal checks; finalise roles and tenant/property/resident/bed relationships; define isolation tests; enforce the mandatory free-only software/services policy; establish CI and local development workflow.

Exit: validated workflows, reviewed architecture, agreed MVP and pilot operators.

## Phase 1 — Operational MVP
Tenant/property onboarding; buildings, floors, rooms, beds/berths and dimensions; room amenities and lockers; kitchen/bathroom/facility catalogue; essential equipment register (geyser, AC, fans, cooking appliances, TV and shared assets); resident lifecycle and occupancy history; role and property-scoped access; basic rent, deposits, invoices and manual payments; food menus and preferences; announcements and resident communication; complaints and maintenance; cleaning schedules and staff tasks; English, Telugu and Hindi foundations; tenant branding and platform subdomain routing.

Exit: pilot operators can run supported daily workflows; tenant isolation tests pass.

## Phase 2 — Operational automation
Visitor management and parking; recurring billing and reminders; maintenance asset schedules; staff task history; reports and exports; custom-domain onboarding; notification preferences; laundry and additional services if validated; improved resident mobile experience.

## Phase 3 — Scale
Shared Android app; multi-property reporting; optional roommate preferences with consent and safeguards; additional Indian languages; premium branded app builds if justified; integrations chosen for value, portability and cost; expansion to additional cities.

## Pilot hypothesis
A small pilot of approximately five properties and 300–500 beds was previously proposed as a hypothesis. Validate the number and mix through operator discovery. Potential Hyderabad discovery areas include Madhapur, Gachibowli, Kondapur, Kukatpally, Ameerpet and Miyapur.

## Open decisions
1. Exact MVP workflows and role permissions.
2. Auth provider and identity model.
3. When to introduce the NestJS API.
4. PostgreSQL hosting and backup under the no-paid constraint.
5. File storage and retention.
6. Realtime requirements.
7. Custom-domain provider and certificate automation.
8. Subscription pricing and bed/property limits.
9. Whether visitor management belongs in MVP.
10. Whether responsive web is sufficient for first pilot.
11. Legal review of privacy notice, retention and customer agreements.
12. Domain and trademark clearance for WENORAQ.

## Decision log
Product: Accommodation Operating System. Customers: PG, hostel and co-living operators. Payer: operator, monthly subscription. Users: owners/admins, residents and staff. Brand: WENORAQ. Branding: full white-label. Domains: platform subdomains and customer-owned custom domains. Mobile: shared Android app first; separate branded apps later only if justified. Architecture: modular monolith initially. Database: PostgreSQL. Frontend: Next.js + TypeScript. Cost principle: free/open-source-first; no paid or billable service without explicit review and approval.

## Additional documentation
- [Facilities, rooms and equipment catalogue](FACILITIES_EQUIPMENT.md)
- [Mandatory free/open-source technology policy](FREE_ONLY_POLICY.md)
