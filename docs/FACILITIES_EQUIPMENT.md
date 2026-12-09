# WENORAQ — Property Facilities, Rooms and Equipment Catalogue

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/FACILITIES_EQUIPMENT.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((WENORAQ — Property Facilities, Rooms and Equipment Catalogue))
   "✨ Purpose"
   "✨ 1. Property and building structure"
   "✨ 2. Room and space catalogue"
   "✨ Room types"
   "✨ Room attributes"
   "✨ Bathrooms and washrooms"
   "✨ 3. Beds, bunk beds and mattress sizes"
   "✨ Bed types"
```

**Status:** Product specification for discovery. This is a configurable catalogue, not a construction code, engineering specification or safety certification.

## ✨ Purpose

WENORAQ must describe the physical accommodation as accurately as it manages residents and payments. Each property should be able to model its buildings, floors, spaces, rooms, beds, facilities, appliances, furniture, utility assets and shared amenities.

The catalogue must support different property types and local naming. Do not assume every PG or hostel has every facility.

## ✨ 1. Property and building structure

Recommended hierarchy:

`Tenant → Property → Building/Block → Floor → Space/Room → Bed or Asset`

A property may have multiple buildings/blocks, and a building may have basements, ground floor, numbered floors, terrace/roof and service floors.

For each property:
- Property type: PG, student hostel, working-professional hostel, co-living, serviced accommodation or configurable type.
- Address, map coordinates (optional), operating hours, contact and emergency contacts.
- Total land/building area (optional), number of blocks/floors/rooms/beds.
- Facilities available, house rules, accessibility information and language settings.
- Utility supply: electricity, water source, hot water, cooking fuel, internet, waste handling and backup power.
- Operating status: active, temporarily closed, under renovation or archived.

For each building/block:
- Name/code, purpose, number of floors, access rules and status.
- Building-level equipment and utility assets.
- Emergency exits, assembly point and shared services as recorded by the operator.

For each floor:
- Floor label/number (support basement, ground, mezzanine, terrace and custom labels).
- Floor plan/image attachment (optional), area (optional), access restrictions.
- Rooms/spaces, shared washrooms, kitchen/pantry, lounge, study area, gym, laundry, store, office and utility rooms.
- Fire-safety and accessibility equipment records where applicable.

Avoid relying on a numeric floor alone: labels such as B1, Ground, Mezzanine and Terrace must be supported.

## ✨ 2. Room and space catalogue

A room is a physical space; a bed is a separately allocatable sleeping place. This distinction is essential for shared rooms and dormitories.

### ✨ Room types
- Single occupancy.
- Double sharing / twin sharing.
- Triple sharing.
- Four or more sharing / dormitory.
- Premium/private room.
- Couple/family room, if the operator offers it.
- Accessible room.
- Staff/warden room.
- Study room, meeting room, lounge, kitchen, pantry, dining hall, store, laundry, gym, office, reception, bathroom and other configurable spaces.

### ✨ Room attributes
- Room number/code, floor, room type and display name.
- Length, width, ceiling height and area with explicit unit (mm/cm/m or sq ft/sq m).
- Maximum approved occupancy and currently configured bed count.
- Attached/shared bathroom; balcony; window; natural light; ventilation.
- Flooring type, wall/ceiling notes and condition.
- Cooling: none, fan, air conditioning or other.
- Furnishing and included amenities.
- Accessibility attributes (step-free access, door width, grab rails, accessible bathroom, lift access) where verified.
- Rent/price configuration belongs to the commercial/room offering, not the physical room record.
- Photos, floor-plan reference, notes and condition history.

Room status: Available, Partially occupied, Fully occupied, Reserved, Maintenance, Blocked and Inactive. Availability should be derived from beds and reservations wherever possible, not manually duplicated.

### ✨ Bathrooms and washrooms
Record attached/private or shared; floor/location; toilets; wash basins; showers; taps; mirrors; exhaust fans; hot-water availability; water-pressure issues; accessibility features; cleaning frequency and condition. Fixtures should be tracked as maintainable assets when useful.

## ✨ 3. Beds, bunk beds and mattress sizes

A bed is an inventory unit that can be assigned to one resident at a time. Store frame dimensions separately from mattress dimensions.

### ✨ Bed types
- Single/standard bed.
- Single cot / platform bed.
- Double bed.
- Queen bed.
- King bed.
- Bunk bed (upper/lower berth are separate allocatable bed spaces).
- Loft bed.
- Sofa bed / fold-out bed.
- Floor mattress / temporary sleeping arrangement, only if permitted by property policy.
- Custom bed type.

### ✨ Reference mattress sizes

These are common catalogue starting points, not mandatory Indian standards. Actual supplied mattress dimensions must be measured and recorded; manufacturers and regions vary.

| Label | Approx. width × length |
|---|---:|
| Single | 90 × 190 cm |
| Single long | 90 × 200 cm |
| Small double | 120 × 190 cm |
| Double | 135 × 190 cm |
| Double long | 135 × 200 cm |
| Queen | 150 × 200 cm |
| King | 180 × 200 cm |

Allow custom width, length and thickness in centimetres. Store the source/measurement date if dimensions are approximate.

### ✨ Bed/berth fields
- Bed code, room, bed type, frame size and mattress size.
- Bunk group and berth position (upper/lower) for bunk beds.
- Mattress included, pillow, bedsheet, blanket and storage provision.
- Bed condition, installation date, last inspection and notes.
- Occupancy state: Available, Reserved, Occupied, Maintenance or Blocked.
- Resident assignment history; never overwrite previous assignments.

Do not allocate both berths as one bed. Each bunk berth is independently bookable and has its own condition/maintenance record. Record the manufacturer's safe load rating only from its label/manual; do not infer it.

## 📁 4. Lockers, wardrobes and personal storage

Support:
- Individual locker, shared locker, wardrobe, cupboard, under-bed drawer, shoe rack, luggage shelf and digital/electronic locker.
- Location: room, bed, floor or common area.
- Dimensions (height × width × depth), material, number of compartments and lock type.
- Locker/compartment identifier, assigned resident, assignment start/end and handover status.
- Key count/return status or electronic-lock reference; never store unlock PINs or master credentials in plain text.
- Condition, spare-key custody policy and maintenance history.

A locker can be assigned independently from a bed. A resident may have multiple storage allocations if the property policy permits it.

## 🍽️ 5. Kitchen, pantry and dining facilities

A property can have one central kitchen, floor pantry, shared kitchen or room-level kitchenette.

### 🍽️ Kitchen space details
- Kitchen type and location; access hours and permitted users.
- Approximate dimensions and capacity.
- Preparation, cooking, washing, dry-storage, cold-storage and serving zones.
- Worktops, sinks, drainage, exhaust/ventilation, lighting and cleaning schedule.
- Drinking-water point and water purifier details.
- Food storage rules, waste segregation and pest-control schedule.
- Dining tables/seats and meal-service capacity.
- Equipment inventory and inspection/cleaning logs.

### 🍽️ Kitchen equipment catalogue
- Gas cooktop/stove: burner count, fuel category (LPG cylinder or piped natural gas), make/model and service record.
- Induction cooktop and electric hot plate.
- Commercial range, oven, microwave and toaster.
- Refrigerator, freezer, deep freezer and water cooler.
- Water purifier: technology/type as shown by manufacturer, model, filter replacement schedule and service history.
- Chimney/range hood and exhaust fan.
- Mixer/grinder, blender, food processor, rice cooker, pressure cooker, kettle and other small appliances.
- Dishwasher, washing sink, dish racks and waste bins.
- LPG cylinder asset/register if used: cylinder identifier as appropriate, supplier/service records and storage/inspection records. Do not store sensitive supplier account credentials.
- Piped-gas connection and meter reference where applicable.

For cooking fuel, record only the installed and approved fuel arrangement (for example, LPG, piped natural gas or electric/induction). Do not treat gas cylinders, regulators or installation as ordinary movable stock; require operator-maintained inspection/service records and qualified service personnel. WENORAQ is not a substitute for applicable fire, building, gas or food-safety requirements.

### 🍽️ Food operations
Connect kitchen capacity and equipment to mess planning, meal slots, expected servings, menu, ingredient stock (future module), cleaning and maintenance. Meal attendance and food preferences remain resident-level records with privacy controls.

## 🏗️ 6. Geysers and hot-water systems

Support the generic term **geyser / water heater** and distinguish the actual equipment type:
- Electric storage water heater (tank).
- Electric instant / tankless water heater.
- Gas water heater (only where lawfully installed and approved).
- Solar water-heating system.
- Centralised boiler/hot-water plant.
- Heat-pump water heater.
- Other/custom.

### ✨ Geyser asset fields
- Type, make, model, serial/asset tag.
- Rated capacity (litres) for storage units; rated power (kW) where on the nameplate.
- Energy/fuel type, installation location and rooms/bathrooms served.
- Installation/commissioning date, warranty expiry and service provider.
- Manufacturer's manual, service schedule, last service and next due date.
- Inspection status, reported fault, repair history and out-of-service status.

Do not infer electrical load, gas suitability, pressure limits or installation clearances. Store nameplate/manual details and have installation, repair and inspection performed by qualified personnel under applicable local requirements. A failed hot-water system should create a maintenance ticket and notify affected residents when relevant.

## ✨ 7. Cooling, fans and ventilation

### ✨ Air conditioning types
- Split AC (indoor/outdoor unit linked as one system).
- Window AC.
- Portable AC.
- Cassette AC.
- Ducted/central AC.
- VRF/VRV or other multi-split system.
- Other/custom.

Record make/model, serial/asset tag, room/area served, rated capacity (commonly BTU/h or tonnes as labelled), energy rating/year where available, refrigerant as per nameplate, installation date, warranty, filter-cleaning schedule, service history and condition. Link indoor/outdoor units to one system so the same AC is not counted twice.

### ✨ Fans and ventilation
- Ceiling fan, wall fan, pedestal/stand fan, table fan, exhaust fan, ventilation blower and air curtain.
- Record quantity, location, make/model, regulator/controller type, condition and service history.
- Ventilation assets may be room-level, bathroom-level or shared-area assets.

Do not use a single generic "fan count" if individual assets need maintenance tracking.

## ✨ 8. Electrical, lighting and power backup

Catalogue:
- Lights (LED panel, tube, bulb, emergency light), switches, sockets and distribution boards.
- Fans and regulators.
- Inverter, UPS, battery bank, generator and solar PV system.
- Lift/elevator and access-control equipment.
- CCTV/security equipment where legally and appropriately used.
- Network equipment: router, access point, switch, modem and internet connection.
- Earthing/inspection record and electrical maintenance events.

Capture manufacturer/nameplate details and service dates. Do not provide DIY electrical repair instructions; assign work to qualified technicians. Sensitive CCTV footage and access logs require strict permissions and retention controls.

## 🛠️ 9. TVs, entertainment and common-area equipment

Catalogue:
- Television: LED/LCD/OLED/QLED or other display technology as specified by manufacturer; screen size (inches), make/model, serial/asset tag, location, remote/accessory inventory and warranty.
- Set-top box, streaming device, speakers, amplifier, projector and screen.
- Study desks, chairs, sofas, dining tables, bookshelves, whiteboards and notice boards.
- Shared computers/printers, if provided.
- Board games, sports equipment and other shared-use items.

Record whether the item is room-provided or common-area/shared. Avoid storing personal streaming-service passwords.

## ✨ 10. Gym and recreation facilities

Gym may be a room/space with individual assets:
- Cardio: treadmill, exercise bike, cross trainer, rowing machine.
- Strength: multi-gym, cable machine, bench, squat rack, weights and dumbbells.
- Accessories: mats, resistance bands, skipping ropes, stability balls and foam rollers.
- Other recreation: indoor games, outdoor play equipment and sports gear.

Track manufacturer, model, asset tag, purchase/installation date, warranty, user instructions/manual, inspection schedule, service history and out-of-service status. Record facility access rules, opening hours, capacity and cleaning schedule. Gym equipment inspection and repairs must follow manufacturer instructions and qualified service guidance.

## 🏡 11. Laundry, water and other shared facilities

### 🏡 Laundry
Washing machine (front/top load, capacity in kg), dryer, washer-dryer, ironing board, iron, drying racks, laundry counter, token/booking rules and service/cleaning records.

### ✨ Water and plumbing
Water tanks, pumps, borewell/municipal supply (as applicable), filters, RO units, pressure pumps, plumbing fixtures, sump, drainage and leak sensors. Track capacity and service/cleaning dates where labelled or documented.

### ✨ Other facilities
Lift, staircase, ramp, reception, security desk, study room, meeting room, lounge, terrace, garden, bicycle parking, two-wheeler/car parking, EV charging point, first-aid station and waste collection area.

## ✨ 12. Asset register and lifecycle

Every maintainable asset should support:
- Unique asset ID/tag and category/subcategory.
- Tenant, property, building, floor and optional room/location.
- Parent/child relationship (for example, AC system and indoor/outdoor units).
- Make, model, serial number, manufacturer and supplier (optional).
- Purchase/commissioning date, purchase cost (optional), warranty start/end.
- Quantity and unit for consumables; individual asset records for maintainable equipment.
- Current condition: New, Good, Fair, Needs attention, Faulty, Under repair, Retired.
- Operational status: In service, Out of service, Reserved, Missing, Disposed.
- Assigned staff/vendor (if applicable).
- Manual/warranty/invoice attachments with access controls.
- Last inspection/service, next due date, downtime and repair history.
- Disposal/retirement reason and date.

Do not force every low-value item to have an individual serialised record. Allow quantity-based inventory for consumables and bulk furniture; use individual assets for equipment with warranty, safety, maintenance or assignment needs.

## 🛠️ 13. Maintenance and inspection workflows

- Preventive schedule: recurring inspection, cleaning, filter change or servicing.
- Reactive ticket: resident/staff report, issue category, location, photo (optional), priority and affected residents.
- Assignment: authorised in-house staff or external technician.
- Work log: diagnosis, parts, labour, expenses, status and completion date.
- Verification: operator/manager sign-off; resident confirmation where appropriate.
- Downtime: asset unavailable, temporary alternative and restoration time.
- Alerts: overdue service, warranty expiry, recurring faults and critical facility outage.

Maintenance status should be separate from the asset's physical condition. Preserve immutable event history for important changes.

## ✨ 14. Cleaning and hygiene

Cleaning plans can attach to rooms, bathrooms, kitchens, gyms, common areas and individual equipment. Support frequency, checklist, assigned staff, scheduled window, completion, exception reason and feedback.

Example checklists:
- Room: floor, dusting, bins, surfaces, ventilation and shared touchpoints.
- Bathroom: fixtures, drains, mirrors, floors and consumables.
- Kitchen: counters, sinks, cooking surfaces, refrigerator checks and waste.
- Gym: equipment wipe-down, floor and shared accessories.
- Water purifier/geyser/AC: only the cleaning or service tasks specified by the manufacturer or qualified provider.

Cleaning completion must not be represented as a technical safety inspection.

## 👥 15. Accessibility and inclusive facilities

Where present, record step-free entrance, lift, ramp, accessible washroom, grab rails, door widths, accessible room/bed, visual/audible alerts and other accessibility features. Mark whether a feature has been verified and when. Do not infer accessibility from photographs.

## 🧭 16. Suggested MVP scope

Start with a practical subset:
1. Property → building → floor → room → bed hierarchy.
2. Room type, dimensions, occupancy capacity and attached/shared bathroom.
3. Bed type, frame/mattress dimensions, bunk berth and condition.
4. Lockers and wardrobe assignment.
5. Room amenities: AC, fan, TV, desk, chair, storage and attached bathroom.
6. Kitchen and dining area with basic appliance inventory.
7. Geyser/hot-water type and service tracking.
8. Shared facilities such as gym, laundry, parking and common areas.
9. Asset status, location, photos/manuals and maintenance history.
10. Cleaning schedules for rooms, bathrooms, kitchen and common areas.

Advanced procurement, depreciation, stock accounting, vendor contracts, IoT sensors and predictive maintenance are later features.

## 🗄️ 17. Important modelling rules

- Room, bed, locker, facility and asset are separate concepts.
- A bed is allocatable; a room is a space; an asset is maintainable equipment.
- A facility can be a space containing multiple assets (gym, kitchen, laundry).
- An asset may serve multiple rooms (central hot-water plant, generator, water pump).
- Equipment may be installed, moved, temporarily unavailable, repaired or retired; retain location and status history.
- Store measurements with units; never mix inches, centimetres, feet and millimetres without explicit units.
- Use manufacturer labels/manuals for technical specifications; allow Unknown/Not recorded.
- Do not invent standard dimensions, capacity, safety ratings or service intervals.
- Keep tenant/property scope on all records and attachments.
- Restrict access to asset cost, supplier, security-system and maintenance records according to role.

## ✨ 18. Discovery checklist

Before finalising this module, interview operators and inspect a representative property:
- How many blocks, floors, rooms, beds and bathrooms?
- Which room/bed types and mattress dimensions are actually used?
- Are lockers individually assigned or shared?
- Is the kitchen central, floor-based or room-level?
- LPG, piped gas, induction or mixed cooking?
- Individual geysers or central hot-water system?
- Which AC/fan/TV models and service routines are common?
- Which facilities are resident-accessible and what are their hours/capacity?
- Who inspects and maintains equipment?
- Which assets need individual tracking versus quantity counts?
- What information should residents see versus staff/managers only?
