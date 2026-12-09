# WENORAQ — Product Vision

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/PRODUCT_VISION.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((WENORAQ — Product Vision))
   "✨ The problem"
   "✨ The vision"
   "👥 Customers and users"
   "✨ Accommodation types"
   "✨ Product experience"
   "✨ Product promise"
   "🧭 Principles"
   "✨ Geography"
```

**Tagline:** Where better living begins.  
**Category:** Accommodation Operating System  
**Initial market:** Hyderabad, India

## ✨ The problem

PGs, hostels and co-living operators coordinate room allocation, resident onboarding, rent and deposits, food, announcements, complaints, maintenance, housekeeping, staff, visitors, parking and resident services through disconnected tools and manual processes. This creates duplicated work, missed follow-ups and inconsistent resident experiences.

## ✨ The vision

WENORAQ brings the operational lifecycle of an accommodation business into one configurable platform: the business, its brands and properties, rooms, residents, staff, services and financial records. It is an operating system for accommodation operators, not initially a public booking marketplace.

## 👥 Customers and users

- Paying customer and subscription boundary: accommodation business / tenant.
- Ownership model: one business may own multiple brands; each brand may own multiple properties.
- Daily users: platform super admin, business owner/admin, brand manager, property manager, warden, accountant, operational staff and resident.
- User access may be business-, brand- or property-scoped, with different roles at different scopes.
- Residents and staff use the subscribed operator experience; they do not need separate SaaS subscriptions in the proposed model.

## ✨ Accommodation types

PGs, student and working-professional hostels, co-living spaces and multi-property operators. Property configuration determines workflows; avoid assumptions that only work for one accommodation type.

## ✨ Product experience

- Responsive web application for management and resident access.
- One shared Android application for residents, built on the same backend APIs.
- White-label tenant and property experiences using verified platform subdomains or customer-owned domains.
- Individual user language preferences, subject to languages enabled by the platform and tenant.
- Role-specific dashboards and reports across business, brand and property scopes.

## ✨ Product promise

One source of truth for properties, rooms, beds and occupancy; complete resident lifecycle and daily operations; better communication and resident community; transparent rent and deposit tracking; predictable cleaning and maintenance; customer-branded experiences; and language choices for residents and teams.

## 🧭 Principles

1. Operations before marketplace.
2. One configurable product, not separate applications per customer.
3. Tenant isolation by design, with a path to dedicated databases where justified.
4. Auditability for finance, occupancy, support access and permissions.
5. Mobile-friendly frontline workflows.
6. Progressive complexity and simple common actions.
7. Privacy by default and data minimisation.
8. Portable technology and documented exports.
9. Strict zero-cost software and services; no paid or usage-billed dependencies without an explicit owner-approved policy change.
10. Multilingual foundations; no hardcoded interface strings.
11. Complete product scope delivered in validated phases, not all at once.

## ✨ Geography

Start with operator discovery and pilots in Hyderabad. Validate workflows across property sizes before expanding to other Indian cities. Keep internationalisation in mind without building unvalidated country-specific features.

## ✨ Not in the initial product

Public booking marketplace, payment wallet, full accounting ERP/statutory filing, biometric attendance, mandatory identity-document repository, per-customer native apps and premature microservices. These exclusions can be revisited only through explicit product discovery and decision updates.
