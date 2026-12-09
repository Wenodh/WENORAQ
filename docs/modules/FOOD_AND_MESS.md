# Food and Mess Management

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/modules/FOOD_AND_MESS.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((Food and Mess Management))
   "✨ Objective"
   "🧭 Functional scope"
   "🍽️ Meal planning"
   "🔐 Dietary preferences and entitlements"
   "✨ Attendance and feedback"
   "🍽️ Kitchen operations"
   "💳 Finance and analytics"
   "✨ Configuration boundaries"
```

**Scope selected:** Complete  
**Status:** Confirmed product scope; not implemented.

## ✨ Objective
Support properties that provide meals through an in-house kitchen, external caterer, meal subscription or mixed model. Food operations must be configurable because not every property serves every meal or dietary category.

## 🧭 Functional scope
### 🍽️ Meal planning
- Configurable meal categories: breakfast, brunch, lunch, snacks, dinner, late-night and custom.
- Daily, weekly and monthly menus.
- Reusable menu templates at brand level, with property-level schedules and overrides.
- Kitchen and serving-location assignments.
- Menu publication, revision history and cutoff times.

### 🔐 Dietary preferences and entitlements
- Vegetarian, non-vegetarian, vegan, Jain, egg and custom dietary tags.
- Resident-specific preferences and allergy information only when necessary, with restricted access.
- Meal subscriptions and entitlements by resident, plan, date and meal.
- Pause, holiday, guest meal and special-event rules.

### ✨ Attendance and feedback
- Meal attendance/check-in, entitlement validation and exception handling.
- Meal feedback, ratings and issue reporting.
- Avoid treating attendance as proof of food quality or as a financial payment record.

### 🍽️ Kitchen operations
- Recipes and ingredient quantities.
- Ingredient inventory, stock movements, batches, expiry and wastage.
- Purchase requests/orders, suppliers, receipts and invoice attachments.
- Food costing, per-meal cost, consumption and wastage analysis.
- Kitchen task/shift coordination and hygiene checklists.

### 💳 Finance and analytics
- Food plan charges and additional meal charges flow through the finance module.
- Purchases and supplier invoices create expense records; do not duplicate accounting ledgers.
- Reports: meals served, attendance, cost per meal, ingredient consumption, stock variance, wastage and feedback trends.

## ✨ Configuration boundaries
Menu planning, meal attendance and food inventory are separate capabilities. A property may enable one without adopting every kitchen feature. Brand templates can be reused, but property availability, kitchen assignment, ingredients and stock are property-specific.

## 👥 Roles
Likely roles include Kitchen Manager, Kitchen Supervisor, kitchen staff, property manager, accountant and resident. Enforce property scope and sensitive supplier/financial permissions.

## 🗄️ Data principles
Use dated menu versions, explicit meal entitlements, immutable stock movements and auditable purchase/adjustment history. Track units of measure and conversions carefully. Avoid negative inventory except through an explicitly audited exception.

## 🔐 Privacy and safety
Collect allergy/diet information only for a clear operational purpose and restrict it. Do not expose one resident's personal dietary notes to other residents. Food safety, hygiene and local regulatory workflows require operator/legal validation.

## ✅ Acceptance outcomes
A property can configure its meals, publish menus, define resident entitlements, record meal attendance, manage ingredient purchasing/stock and review food cost/wastage without corrupting resident billing.

## ✨ Phasing
Start with menus, meal entitlements, attendance and simple expenses. Add recipes, inventory, supplier purchasing, costing and advanced analytics in later validated increments.

## ✨ Related modules
[Resident lifecycle](RESIDENT_LIFECYCLE.md) · [Finance](FINANCE.md) · [Workforce](WORKFORCE.md) · [Reports](REPORTS_ANALYTICS.md)
