# Financial Management

<!-- WENORAQ_VISUAL_LAYER -->
> 🏡 **WENORAQ · Knowledge Base** &nbsp;|&nbsp; 📘 `docs/modules/FINANCE.md`
>
> [!TIP]
> **Reading guide:** Use the visual map below to navigate this document. Decision status and deferred items remain authoritative; diagrams explain relationships but do not create new approvals.

### 🗺️ Visual guide

```mermaid
mindmap
  root((Financial Management))
   "✨ Objective and boundary"
   "💳 Charges and billing"
   "👥 Resident ledger"
   "✨ Deposits"
   "💳 Payments"
   "✨ Invoices and receipts"
   "✨ Expenses and suppliers"
   "📊 Business reporting"
```

**Scope selected:** Complete  
**Status:** Confirmed product scope; not implemented.

## ✨ Objective and boundary
Provide operational accommodation billing and financial visibility. The initial product is not a statutory accounting ERP, GST filing system, tax adviser or bank disbursement platform.

## 💳 Charges and billing
Support monthly/weekly/daily rent, advance payments, prorated periods, deposits, late fees where configured, discounts, one-time charges and add-ons such as food, laundry, parking, electricity, maintenance and other services. Keep charge definitions, invoices and receipts distinct.

## 👥 Resident ledger
Show charges, invoices, payments, allocations, credits, refunds and outstanding balances. Support partial payments, overpayments, advance balances and adjustments. Never silently mutate a settled transaction; use linked reversals/adjustments with reason and approval.

## ✨ Deposits
Track refundable security deposits separately from rent revenue and advances. At checkout, calculate deductions with reason/evidence and approval; show gross deposit, deductions, refunds and remaining liability.

## 💳 Payments
Initial entry modes include cash, UPI, bank transfer, card and manual/offline records. Capture method, reference, amount, date, collector, allocation and evidence. Initial workflow may record UPI/bank references manually; no payment gateway is mandatory.

## ✨ Invoices and receipts
Numbered invoices/receipts, tenant/property identity, resident, line items, tax fields only when legally reviewed, payment status, due date and downloadable document. Ensure invoice numbering rules are configurable and auditable.

## ✨ Expenses and suppliers
Record expense category, property/brand, vendor, bill/receipt, due/paid status, payment mode, approval and allocation. Support budgets, recurring expenses and supplier records.

## 📊 Business reporting
Income/expense summaries, cash flow, outstanding receivables, collections, refunds, deposit liabilities, property comparisons and reconciliation. Clearly distinguish cash movement from revenue recognition and refundable liabilities.

## 🗄️ Data and controls
- Store INR in integer paise; never use floating point for money.
- Use immutable transaction/event history and explicit ledger allocations.
- Use idempotency keys for payment capture/import.
- Enforce role-based maker/checker approvals for refunds, write-offs and adjustments.
- Keep timestamps and property timezone explicit.
- Reconciliation must detect duplicate references and unmatched entries without silently deleting them.

## 🧭 Not in initial scope
Statutory books, automated GST returns, income-tax filings, payroll compliance, bank integrations/disbursements and payment-gateway dependency.

## ✨ Phasing
Start with charges, invoices, manual payment recording, resident ledger, deposits and basic expense tracking. Add reconciliation, budgets, supplier workflows and advanced analytics in later phases.

## ✨ Related modules
[Resident lifecycle](RESIDENT_LIFECYCLE.md) · [Food](FOOD_AND_MESS.md) · [Laundry](LAUNDRY.md) · [Parking](PARKING_VEHICLES.md) · [Subscriptions](../SUBSCRIPTIONS.md)
