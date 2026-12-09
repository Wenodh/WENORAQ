# WENORAQ — Product Requirements

**Status:** Draft for discovery and validation.

## Roles
| Role | Responsibilities |
|---|---|
| Platform super admin | Platform operations, tenant lifecycle, plans and support |
| Tenant owner | Subscription, business settings, properties and oversight |
| Property manager | Property operations, residents, rooms, billing and reports |
| Warden | Resident coordination, visitors and notices |
| Staff | Assigned cleaning, maintenance, laundry and operational tasks |
| Resident | Stay details, bills, notices, food, requests and services |

Permissions must be explicit, scoped and revocable. Role names alone must not grant access to every property.

## Functional modules

### Tenant and property
Create tenant businesses and multiple properties. Configure property type, address, policies, default language, status and enabled modules.

### Inventory
Model building → floor → room → bed. Track bed-level states: Available, Reserved, Occupied, Maintenance and Blocked. Prevent overlapping active assignments and retain history.

### Facilities, rooms and equipment
Model the physical property in detail: buildings/blocks, floors (including basement, ground and terrace labels), rooms and room dimensions, bathrooms, kitchens/pantries, dining spaces, beds/berths, mattress sizes, lockers/wardrobes and shared facilities. Maintain a configurable catalogue for geysers/water heaters, gas/electric/induction cooking appliances, AC types, fans, TVs, lighting, power backup, water systems, laundry equipment, gym equipment, lifts, networking and other assets. Each maintainable asset needs a location, condition, service/warranty history and operational status. See [Facilities and Equipment Catalogue](FACILITIES_EQUIPMENT.md).

### Resident lifecycle
Invite and onboard residents; record check-in, check-out, bed assignment and transfers. Collect only necessary profile and emergency-contact information. Revoke access appropriately after checkout.

### Food and mess
Create menus and meal slots; manage preferences, opt-in/out, meal attendance and meal-demand estimates. Dietary labels must be user-provided, not inferred.

### Communication
Support tenant/property/floor/room announcements, direct resident-to-management communication and optional community discussion. Private complaints must never appear in public channels.

### Billing and payments
Support rent cycles, deposits, recurring and one-time charges, partial payments, due dates, balances and statements. Begin with manual payment recording and UPI reference reconciliation. Never store UPI PINs, card CVVs or payment credentials.

### Complaints and maintenance
Resident requests with category, description and optional photos. Assignment, priority, status, comments, expenses and resident resolution confirmation. Support preventive maintenance for property assets.

### Cleaning and housekeeping
Daily, weekly, on-request and checkout cleaning. Schedule tasks, assign staff, add checklists and collect feedback. Respect pause/skip requests and property privacy policy.

### Staff
Staff profiles, role, property assignments, task assignment and completion. Shift/attendance features only after validation.

### Visitors and parking
Property-specific visitor approval and logs. Configure parking slots, vehicle details and allocations. Avoid unnecessary visitor identity collection.

### Laundry and other services
Configurable catalogue, pricing and pickup/processing/delivery status. Later phase unless pilot operators prove it essential.

### Roommate compatibility
Optional preferences only after consent, fairness and operational value are validated. Exclude from MVP.

### Languages
Initial UI languages: English, Telugu and Hindi. Later candidates: Tamil, Kannada and Malayalam. Keep user language preference separate from property default. Localise dates, numbers and currency. Do not silently translate user messages.

## Proposed MVP
1. Tenant and property setup.
2. Buildings, floors, rooms, beds, room dimensions and bed/mattress sizes.
3. Basic room amenities, lockers and facility/asset register (kitchen, bathrooms, geysers, ACs, fans, TVs and shared equipment).
4. Resident onboarding and occupancy lifecycle.
5. Basic billing and payment tracking.
6. Food menu and meal preferences.
7. Announcements and resident communication.
8. Complaints, asset maintenance and cleaning schedules/staff tasks.
9. Role-based access.
10. English, Telugu and Hindi foundations.
11. Basic parking if pilot operators require it.

Visitor management can be pulled into MVP if pilot customers require it. Laundry, advanced analytics, roommate matching and public booking are later candidates.

## Acceptance criteria
- No cross-tenant reads or writes, including guessed IDs and altered payloads.
- Managers can only access assigned properties.
- Beds cannot have overlapping active occupancy.
- Residents cannot see another resident's bills or private complaints.
- Financial corrections create auditable adjustments, not destructive edits.
- Duplicate payment submissions are idempotent.
- Notifications do not block core transactions.
- Language changes update UI labels without rewriting message history.
- Cleaning tasks respect configured resident preferences.
- Deactivated users lose access to tenant resources.

## Discovery questions
Validate current bed allocation and transfer workflows; rent cycles and deposit rules; food billing models; mobile vs desktop usage by role; minimum onboarding data; UPI reconciliation; cleaning expectations and resident privacy; and differences between 30-bed and 300-bed operations.

## Technology and cost constraint
All libraries, frameworks, developer tools and production services must comply with [FREE_ONLY_POLICY.md](FREE_ONLY_POLICY.md). Paid software, paid APIs, paid plans, metered usage, hidden charges and trial-to-paid dependencies are prohibited unless the project owner explicitly changes this requirement. A free library paired with paid hosting or an API is not an acceptable solution.
