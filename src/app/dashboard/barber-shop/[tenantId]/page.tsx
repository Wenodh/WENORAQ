"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

type Overview = {
  today: { appointments: number; completed: number; paidAppointments?: number; walkInSales?: number; revenuePaise: number };
  upcomingAppointments: number; activeServices: number; activeStaff: number; totalCustomers: number;
};
type Catalogue = {
  services: { id: string; name: string; description?: string | null; durationMinutes: number; pricePaise: number; isActive: boolean }[];
  staff: { id: string; displayName: string; phone?: string | null; isActive: boolean }[];
};
type WalkInSale = { id: string; receiptNumber: string; customerName?: string | null; customerPhone?: string | null; totalPaise: number; paymentMethod: string; paidAt: string; items: { serviceName: string; staffName?: string | null; quantity: number; lineTotalPaise: number }[] };
type Reconciliation = { date: string; collections: { id: string; type: string; receiptNumber: string; description: string; amountPaise: number; paymentMethod: string; paidAt: string }[]; expenses: { id: string; description: string; category: string; amountPaise: number; paymentMethod?: string | null; incurredAt: string }[]; summary: { collectedPaise: number; appointmentCollectionsPaise: number; walkInCollectionsPaise: number; expensePaise: number; netCashMovementPaise: number; transactionCount: number; expenseCount: number; byPaymentMethod: { method: string; collectedPaise: number; expensePaise: number }[] } };
type Customer = { id: string; fullName: string; phone: string; visitCount: number; appointmentCount: number; walkInCount: number };
type CustomerHistory = { customer: { id: string; fullName: string; phone: string }; totalVisits: number; totalPaidPaise: number; visits: { id: string; type: string; occurredAt: string; status: string; serviceName: string; staffName?: string | null; amountPaise: number; payment?: { receiptNumber: string; amountPaise: number; paymentMethod: string; paidAt: string } | null }[] };
type Appointment = {
  id: string; startsAt: string; endsAt: string; status: string; pricePaise: number; payment?: { id: string; receiptNumber: string; amountPaise: number; paymentMethod: string; paidAt: string } | null;
  service: { name: string }; staff: { displayName: string }; customer: { fullName: string; phone: string };
};

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000";
const indiaToday = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const money = (paise: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(paise / 100);
const time = (value: string) => new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));

export default function BarberShopDashboard({ params }: { params: Promise<{ tenantId: string }> }) {
  const [tenantId, setTenantId] = useState("");
  const [overview, setOverview] = useState<Overview | null>(null);
  const [catalogue, setCatalogue] = useState<Catalogue>({ services: [], staff: [] });
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [customerHistory, setCustomerHistory] = useState<CustomerHistory | null>(null);
  const [walkInSales, setWalkInSales] = useState<WalkInSale[]>([]);
  const [reportDate, setReportDate] = useState(indiaToday);
  const [reconciliation, setReconciliation] = useState<Reconciliation | null>(null);
  const [expenseForm, setExpenseForm] = useState({ description: "", category: "Supplies", amount: "", paymentMethod: "CASH" });
  const [walkIn, setWalkIn] = useState<{ serviceIds: string[]; quantity: number; staffId: string; customerName: string; customerPhone: string; paymentMethod: string }>({ serviceIds: [], quantity: 1, staffId: "", customerName: "", customerPhone: "", paymentMethod: "CASH" });
  const [receipt, setReceipt] = useState<WalkInSale | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState({ category: "GENERAL", rating: 5, comment: "" });
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [form, setForm] = useState({ serviceId: "", staffId: "", customerName: "", customerPhone: "", startsAt: "", customerNote: "" });

  const request = useCallback(async (path: string, init: RequestInit = {}) => {
    const supabase = createClient();
    const { data } = await supabase.auth.getSession();
    if (!data.session?.access_token) throw new Error("Your session has expired. Please sign in again.");
    const response = await fetch(`${apiBase}/api/v1/barber-shop/${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${data.session.access_token}`,
        "x-tenant-id": tenantId,
        ...init.headers,
      },
      cache: "no-store",
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(Array.isArray(result.message) ? result.message.join(" ") : result.message ?? "Request failed.");
    return result;
  }, [tenantId]);

  const refresh = useCallback(async () => {
    if (!tenantId) return;
    const [summary, data, list, sales, customerList, dayReport] = await Promise.all([
      request("overview"), request("catalogue"), request("appointments"), request("sales/walk-ins"), request("customers"), request("reconciliation?date=" + reportDate),
    ]);
    setOverview(summary);
    setCatalogue(data);
    setAppointments(list);
    setWalkInSales(sales);
    setCustomers(customerList);
    setReconciliation(dayReport);
    setWalkIn((current) => ({ ...current, serviceIds: current.serviceIds.filter((id) => data.services.some((item: Catalogue["services"][number]) => item.id === id && item.isActive)).length ? current.serviceIds.filter((id) => data.services.some((item: Catalogue["services"][number]) => item.id === id && item.isActive)) : data.services.filter((item: Catalogue["services"][number]) => item.isActive).slice(0, 1).map((item: Catalogue["services"][number]) => item.id), staffId: data.staff.some((item: Catalogue["staff"][number]) => item.id === current.staffId && item.isActive) ? current.staffId : data.staff.find((item: Catalogue["staff"][number]) => item.isActive)?.id || "" }));
    setForm((current) => ({
      ...current,
      serviceId: data.services.some((item: Catalogue["services"][number]) => item.id === current.serviceId && item.isActive) ? current.serviceId : data.services.find((item: Catalogue["services"][number]) => item.isActive)?.id || "",
      staffId: data.staff.some((item: Catalogue["staff"][number]) => item.id === current.staffId && item.isActive) ? current.staffId : data.staff.find((item: Catalogue["staff"][number]) => item.isActive)?.id || "",
    }));
  }, [request, tenantId, reportDate]);

  useEffect(() => { params.then(({ tenantId: id }) => setTenantId(id)); }, [params]);
  useEffect(() => {
    if (!tenantId) return;
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      refresh().catch((cause) => {
        if (active) setError(cause instanceof Error ? cause.message : "Unable to load this shop.");
      }).finally(() => {
        if (active) setLoading(false);
      });
    });
    return () => { active = false; };
  }, [tenantId, refresh]);

  async function createAppointment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true); setError("");
    try {
      await request("appointments", { method: "POST", body: JSON.stringify({ ...form, startsAt: new Date(form.startsAt + ":00+05:30").toISOString() }) });
      setForm((current) => ({ ...current, customerName: "", customerPhone: "", customerNote: "", startsAt: "" }));
      await refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Unable to create appointment."); }
    finally { setSaving(false); }
  }


  async function createWalkIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaving(true); setError(""); setReceipt(null);
    try {
      const sale = await request("sales/walk-ins", { method: "POST", body: JSON.stringify({ customerName: walkIn.customerName || undefined, customerPhone: walkIn.customerPhone || undefined, paymentMethod: walkIn.paymentMethod, items: walkIn.serviceIds.map((serviceId) => ({ serviceId, quantity: Number(walkIn.quantity), staffId: walkIn.staffId || undefined })) }) });
      setReceipt(sale); setWalkIn((current) => ({ ...current, quantity: 1, customerName: "", customerPhone: "" })); await refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Unable to complete checkout."); }
    finally { setSaving(false); }
  }

  async function createExpense(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaving(true); setError("");
    try {
      await request("expenses", { method: "POST", body: JSON.stringify({ description: expenseForm.description, category: expenseForm.category, amountPaise: Math.round(Number(expenseForm.amount) * 100), paymentMethod: expenseForm.paymentMethod, incurredAt: new Date(reportDate + "T12:00:00+05:30").toISOString() }) });
      setExpenseForm({ description: "", category: "Supplies", amount: "", paymentMethod: "CASH" });
      await refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Unable to record expense."); }
    finally { setSaving(false); }
  }

  async function manageRecord(path: string, method: "POST" | "PATCH", payload: object) {
    setSaving(true); setError("");
    try { await request(path, { method, body: JSON.stringify(payload) }); await refresh(); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Unable to save changes."); }
    finally { setSaving(false); }
  }

  async function showCustomerHistory(id: string) {
    setError("");
    try { setCustomerHistory(await request("customers/" + id + "/history")); } catch (cause) { setError(cause instanceof Error ? cause.message : "Unable to load customer history."); }
  }

  async function recordAppointmentPayment(id: string, paymentMethod: string) {
    setSaving(true); setError("");
    try { await request("appointments/" + id + "/payment", { method: "POST", body: JSON.stringify({ paymentMethod }) }); await refresh(); } catch (cause) { setError(cause instanceof Error ? cause.message : "Unable to record payment."); } finally { setSaving(false); }
  }

  async function submitFeedback(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaving(true); setError(""); setFeedbackSent(false);
    try {
      await request("feedback", { method: "POST", body: JSON.stringify(feedback) });
      setFeedback({ category: "GENERAL", rating: 5, comment: "" });
      setFeedbackSent(true);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Unable to send feedback."); }
    finally { setSaving(false); }
  }

  async function changeStatus(id: string, status: string) {
    setError("");
    try { await request(`appointments/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }); await refresh(); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Unable to update appointment."); }
  }

  const field: CSSProperties = { width: "100%", padding: "11px 12px", border: "1px solid #dce5df", borderRadius: 8, background: "#fff", color: "#183528", font: "inherit" };
  const card: CSSProperties = { background: "#fff", border: "1px solid #e5ebe6", borderRadius: 14, padding: 18, boxShadow: "0 4px 18px #163b2510" };

  if (loading) return <main style={{ maxWidth: 1100, margin: "48px auto", padding: 20, color: "#244735" }}>Loading barber shop…</main>;

  return (
    <main style={{ maxWidth: 1100, margin: "32px auto", padding: "0 18px 48px", color: "#183528", fontFamily: "Arial, sans-serif" }}>
      <Link href="/dashboard" style={{ color: "#557a62", textDecoration: "none" }}>← All businesses</Link>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, margin: "18px 0 24px", flexWrap: "wrap" }}>
        <div><p style={{ color: "#66836f", letterSpacing: 2, fontSize: 11, fontWeight: 700 }}>WENORAQ · BARBER SHOP</p><h1 style={{ margin: "5px 0", fontSize: 30 }}>Shop overview</h1><p style={{ color: "#718078", margin: 0 }}>Appointments, services and your daily business at a glance.</p></div>
        <button onClick={() => refresh().catch((e) => setError(e.message))} style={{ border: "1px solid #cddbd1", borderRadius: 9, padding: "10px 14px", background: "#fff", color: "#244735" }}>Refresh</button>
      </header>
      {error && <p role="alert" style={{ background: "#fff0ed", color: "#9a3528", borderRadius: 9, padding: 12 }}>{error}</p>}
      {overview && (() => {
        const steps = [
          { label: "Review your service menu", done: overview.activeServices > 0, target: "#services-team", hint: "Add or adjust services and prices." },
          { label: "Add your team", done: overview.activeStaff > 0, target: "#services-team", hint: "Add at least one staff member." },
          { label: "Record your first visit", done: appointments.length > 0 || walkInSales.length > 0, target: "#appointment-booking", hint: "Create an appointment or complete a walk-in." },
          { label: "Record your first payment", done: (overview.today.paidAppointments ?? 0) > 0 || walkInSales.length > 0 || appointments.some((item) => Boolean(item.payment)), target: "#walk-in-checkout", hint: "Record cash, UPI or card when a customer pays." },
        ];
        const completed = steps.filter((step) => step.done).length;
        return <section style={{ ...card, marginBottom: 18, background: "#f8fbf8" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            <div><p style={{ margin: "0 0 4px", color: "#66836f", fontSize: 11, fontWeight: 700, letterSpacing: 1.5 }}>YOUR FIRST-RUN CHECKLIST</p><h2 style={{ margin: 0, fontSize: 18 }}>{completed === steps.length ? "Your shop is ready for daily operations 🎉" : "Get your shop ready"}</h2></div>
            <strong style={{ color: "#214b36" }}>{completed}/{steps.length} complete</strong>
          </div>
          <div style={{ height: 7, background: "#e4ece5", borderRadius: 9, overflow: "hidden", margin: "12px 0 14px" }}><div style={{ height: "100%", width: (completed / steps.length * 100) + "%", background: "#39734f", transition: "width .2s ease" }} /></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 9 }}>
            {steps.map((step) => <a key={step.label} href={step.target} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: 11, border: "1px solid #e1e9e2", borderRadius: 10, background: "#fff", color: "#244735", textDecoration: "none" }}>
              <span aria-hidden="true" style={{ fontSize: 18, color: step.done ? "#39734f" : "#9aa99d" }}>{step.done ? "✓" : "○"}</span><span><strong style={{ display: "block", fontSize: 13 }}>{step.label}</strong><small style={{ display: "block", color: "#75847a", marginTop: 3 }}>{step.done ? "Completed" : step.hint}</small></span>
            </a>)}
          </div>
        </section>;
      })()}
      {overview && <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 12, marginBottom: 22 }}>
        {[
          ["Today's appointments", overview.today.appointments],
          ["Completed", overview.today.completed],
          ["Appointments paid", overview.today.paidAppointments ?? 0],
          ["Today's revenue", money(overview.today.revenuePaise)],
          ["Upcoming", overview.upcomingAppointments],
          ["Active services", overview.activeServices],
          ["Customers", overview.totalCustomers],
        ].map(([label, value]) => <div key={label} style={card}><p style={{ color: "#748278", fontSize: 12, margin: "0 0 10px" }}>{label}</p><strong style={{ fontSize: 25 }}>{value}</strong></div>)}
      </section>}
      <section id="walk-in-checkout" style={{ ...card, marginBottom: 18 }}>
        <h2 style={{ marginTop: 0, fontSize: 19 }}>⚡ Walk-in checkout</h2>
        <form onSubmit={createWalkIn} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 10, alignItems: "end" }}>
          <label>Services (select multiple)<select required multiple value={walkIn.serviceIds} onChange={e => setWalkIn({ ...walkIn, serviceIds: Array.from(e.target.selectedOptions, option => option.value) })} style={{ ...field, minHeight: 94 }}>{catalogue.services.filter(s => s.isActive).map(s => <option key={s.id} value={s.id}>{s.name} · {money(s.pricePaise)}</option>)}</select></label>
          <label>Quantity<input type="number" min="1" max="20" required value={walkIn.quantity} onChange={e => setWalkIn({ ...walkIn, quantity: Number(e.target.value) })} style={field}/></label>
          <label>Staff (optional)<select value={walkIn.staffId} onChange={e => setWalkIn({ ...walkIn, staffId: e.target.value })} style={field}><option value="">Not assigned</option>{catalogue.staff.filter(s => s.isActive).map(s => <option key={s.id} value={s.id}>{s.displayName}</option>)}</select></label>
          <label>Customer (optional)<input value={walkIn.customerName} onChange={e => setWalkIn({ ...walkIn, customerName: e.target.value })} placeholder="Customer name" style={field}/></label>
          <label>Phone (optional)<input value={walkIn.customerPhone} onChange={e => setWalkIn({ ...walkIn, customerPhone: e.target.value })} placeholder="Phone number" style={field}/></label>
          <label>Payment<select value={walkIn.paymentMethod} onChange={e => setWalkIn({ ...walkIn, paymentMethod: e.target.value })} style={field}><option value="CASH">Cash</option><option value="UPI">UPI</option><option value="CARD">Card</option></select></label>
          <button disabled={saving || !walkIn.serviceIds.length} style={{ border: 0, borderRadius: 8, padding: 12, background: "#214b36", color: "#fff", fontWeight: 700 }}>{saving ? "Saving…" : "Complete & record payment"}</button>
        </form>
        {receipt && <div style={{ marginTop: 16, padding: 16, border: "1px dashed #9ab5a1", borderRadius: 10, background: "#fbfdfb" }}>
          <div id="wenoraq-receipt"><h3 style={{ margin: "0 0 6px" }}>WENORAQ · Receipt</h3><small>{receipt.receiptNumber} · {time(receipt.paidAt)}</small><p>{receipt.customerName || "Walk-in customer"} {receipt.customerPhone ? `· ${receipt.customerPhone}` : ""}</p>
          {receipt.items.map((item, index) => <p key={index} style={{ margin: "5px 0" }}>{item.serviceName} × {item.quantity} {item.staffName ? `· ${item.staffName}` : ""} <strong style={{ float: "right" }}>{money(item.lineTotalPaise)}</strong></p>)}
          <hr/><p><strong>Total: {money(receipt.totalPaise)}</strong> · Paid by {receipt.paymentMethod}</p></div>
          <button type="button" onClick={() => window.print()} style={{ border: "1px solid #cbd9ce", borderRadius: 8, padding: "8px 12px", background: "#fff", color: "#244735" }}>Print receipt</button>
        </div>}
        <h3 style={{ fontSize: 14, marginTop: 20 }}>Today&apos;s walk-in sales</h3>
        {!walkInSales.length ? <p style={{ color: "#7a8980" }}>No walk-in sales recorded today.</p> : walkInSales.map(sale => <div key={sale.id} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "8px 0", borderBottom: "1px solid #edf1ed" }}><span>{sale.receiptNumber} · {sale.customerName || "Walk-in"} · {sale.paymentMethod}</span><strong>{money(sale.totalPaise)}</strong></div>)}
      </section>
      <section id="appointment-booking" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: 18, alignItems: "start" }}>
        <div style={card}>
          <h2 style={{ marginTop: 0, fontSize: 19 }}>Book an appointment</h2>
          <form onSubmit={createAppointment} style={{ display: "grid", gap: 11 }}>
            <label>Customer name<input required minLength={2} value={form.customerName} onChange={e => setForm({ ...form, customerName: e.target.value })} style={field} /></label>
            <label>Phone number<input required value={form.customerPhone} onChange={e => setForm({ ...form, customerPhone: e.target.value })} style={field} /></label>
            <label>Service<select required value={form.serviceId} onChange={e => setForm({ ...form, serviceId: e.target.value })} style={field}>{catalogue.services.filter(s => s.isActive).map(s => <option key={s.id} value={s.id}>{s.name} · {s.durationMinutes} min · {money(s.pricePaise)}</option>)}</select></label>
            <label>Staff member<select required value={form.staffId} onChange={e => setForm({ ...form, staffId: e.target.value })} style={field}>{catalogue.staff.filter(s => s.isActive).map(s => <option key={s.id} value={s.id}>{s.displayName}</option>)}</select></label>
            <label>Date and time<input required type="datetime-local" value={form.startsAt} onChange={e => setForm({ ...form, startsAt: e.target.value })} style={field} /></label>
            <label>Note (optional)<input value={form.customerNote} onChange={e => setForm({ ...form, customerNote: e.target.value })} style={field} /></label>
            <button disabled={saving || !catalogue.services.some(s => s.isActive) || !catalogue.staff.some(s => s.isActive)} style={{ background: "#214b36", color: "#fff", border: 0, borderRadius: 9, padding: 13, fontWeight: 700 }}>{saving ? "Booking…" : "Create appointment"}</button>
          </form>
          {!catalogue.services.some(s => s.isActive) && <p style={{ color: "#8b5b27" }}>No active services are configured for this shop yet.</p>}
        </div>
        <div id="services-team" style={card}>
          <h2 style={{ marginTop: 0, fontSize: 19 }}>Services & team</h2>
          <h3 style={{ fontSize: 13, color: "#6c7d72" }}>ADD SERVICE</h3>
          <form onSubmit={e => { e.preventDefault(); const f = new FormData(e.currentTarget); void manageRecord("services", "POST", { name: String(f.get("name")), durationMinutes: Number(f.get("duration")), pricePaise: Math.round(Number(f.get("price")) * 100), description: String(f.get("description") || "") }); e.currentTarget.reset(); }} style={{ display: "grid", gridTemplateColumns: "1fr 100px 110px", gap: 8 }}>
            <input name="name" required minLength={2} placeholder="Service name" style={field} />
            <input name="duration" required type="number" min="5" max="480" placeholder="Minutes" style={field} />
            <input name="price" required type="number" min="0" step="1" placeholder="₹ Price" style={field} />
            <input name="description" placeholder="Description (optional)" style={{ ...field, gridColumn: "1 / -1" }} />
            <button disabled={saving} style={{ gridColumn: "1 / -1", border: 0, borderRadius: 8, padding: 10, background: "#214b36", color: "#fff" }}>Add service</button>
          </form>
          <h3 style={{ fontSize: 13, color: "#6c7d72", marginTop: 22 }}>SERVICE CATALOGUE</h3>
          {catalogue.services.map(s => <div key={s.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: "1px solid #edf1ed", opacity: s.isActive ? 1 : .55 }}>
            <div><strong>{s.name}</strong><small style={{ display: "block", color: "#829087" }}>{s.durationMinutes} min · {money(s.pricePaise)} · {s.isActive ? "Active" : "Inactive"}</small></div>
            <div style={{ display: "flex", gap: 6 }}><button disabled={saving} onClick={() => { const name = window.prompt("Service name", s.name); if (name === null) return; const duration = window.prompt("Duration in minutes", String(s.durationMinutes)); if (duration === null) return; const price = window.prompt("Price in rupees", String(s.pricePaise / 100)); if (price === null || !name.trim() || !Number.isInteger(Number(duration)) || Number(duration) < 5 || Number(duration) > 480 || !Number.isFinite(Number(price)) || Number(price) < 0) { setError("Enter a valid service name, duration (5–480 minutes) and price."); return; } void manageRecord(`services/${s.id}`, "PATCH", { name: name.trim(), durationMinutes: Number(duration), pricePaise: Math.round(Number(price) * 100) }); }} style={{ border: "1px solid #cbd9ce", borderRadius: 7, padding: "7px 9px", background: "#fff", color: "#244735" }}>Edit</button><button disabled={saving} onClick={() => void manageRecord(`services/${s.id}`, "PATCH", { isActive: !s.isActive })} style={{ border: "1px solid #cbd9ce", borderRadius: 7, padding: "7px 9px", background: "#fff", color: "#244735" }}>{s.isActive ? "Disable" : "Enable"}</button></div>
          </div>)}
          <h3 style={{ fontSize: 13, color: "#6c7d72", marginTop: 22 }}>ADD TEAM MEMBER</h3>
          <form onSubmit={e => { e.preventDefault(); const f = new FormData(e.currentTarget); void manageRecord("staff", "POST", { displayName: String(f.get("displayName")), phone: String(f.get("phone") || "") }); e.currentTarget.reset(); }} style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 8 }}>
            <input name="displayName" required minLength={2} placeholder="Staff name" style={field} />
            <input name="phone" placeholder="Phone (optional)" style={field} />
            <button disabled={saving} style={{ border: 0, borderRadius: 8, padding: 10, background: "#214b36", color: "#fff" }}>Add</button>
          </form>
          <h3 style={{ fontSize: 13, color: "#6c7d72", marginTop: 18 }}>TEAM</h3>
          {catalogue.staff.map(member => <div key={member.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, padding: "9px 0", borderBottom: "1px solid #edf1ed", opacity: member.isActive ? 1 : .55 }}>
            <div><strong>{member.displayName}</strong><small style={{ display: "block", color: "#829087" }}>{member.phone || "No phone"} · {member.isActive ? "Active" : "Inactive"}</small></div>
            <div style={{ display: "flex", gap: 6 }}><button disabled={saving} onClick={() => { const displayName = window.prompt("Staff member name", member.displayName); if (displayName === null || !displayName.trim()) return; const phone = window.prompt("Phone number (optional)", member.phone || ""); if (phone !== null) void manageRecord(`staff/${member.id}`, "PATCH", { displayName: displayName.trim(), phone }); }} style={{ border: "1px solid #cbd9ce", borderRadius: 7, padding: "7px 9px", background: "#fff", color: "#244735" }}>Edit</button><button disabled={saving} onClick={() => void manageRecord(`staff/${member.id}`, "PATCH", { isActive: !member.isActive })} style={{ border: "1px solid #cbd9ce", borderRadius: 7, padding: "7px 9px", background: "#fff", color: "#244735" }}>{member.isActive ? "Deactivate" : "Reactivate"}</button></div>
          </div>)}
        </div>
      </section>
      <section style={{ ...card, marginTop: 20 }}>
        <h2 style={{ marginTop: 0, fontSize: 19 }}>Appointments</h2>
        {!appointments.length ? <p style={{ color: "#7a8980" }}>No appointments yet. Create the first booking above.</p> : appointments.map(a => <article key={a.id} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) auto", gap: 12, padding: "13px 0", borderBottom: "1px solid #edf1ed", alignItems: "center" }}>
          <div><strong>{a.customer.fullName}</strong><span style={{ color: "#7b8980" }}> · {a.customer.phone}</span><p style={{ margin: "5px 0", color: "#607168", fontSize: 13 }}>{a.service.name} with {a.staff.displayName} · {time(a.startsAt)} · {money(a.pricePaise)}</p><small style={{ color: "#68806f" }}>{a.status} · {a.payment ? "Paid " + a.payment.paymentMethod : "Payment pending"}</small></div>
          {a.status === "SCHEDULED" || a.status === "CONFIRMED" ? <div style={{ display: "flex", flexWrap: "wrap", gap: 7, justifyContent: "flex-end" }}>
            {a.status === "SCHEDULED" && <button onClick={() => changeStatus(a.id, "CONFIRMED")} style={{ border: "1px solid #cbd9ce", borderRadius: 8, padding: "8px 10px", background: "#f6faf6", color: "#244735" }}>Confirm</button>}
            {a.status === "CONFIRMED" && <button onClick={() => changeStatus(a.id, "COMPLETED")} style={{ border: 0, borderRadius: 8, padding: "8px 10px", background: "#214b36", color: "#fff" }}>Complete</button>}
            {!a.payment && <select aria-label={"Record payment for " + a.customer.fullName} disabled={saving} defaultValue="" onChange={e => { if (e.target.value) void recordAppointmentPayment(a.id, e.target.value); }} style={{ ...field, width: "auto", padding: "7px 8px" }}><option value="">Collect payment…</option><option value="CASH">Cash · {money(a.pricePaise)}</option><option value="UPI">UPI · {money(a.pricePaise)}</option><option value="CARD">Card · {money(a.pricePaise)}</option></select>}
            <button onClick={() => changeStatus(a.id, "NO_SHOW")} style={{ border: "1px solid #e6d8bd", borderRadius: 8, padding: "8px 10px", background: "#fffaf0", color: "#805a20" }}>No-show</button>
            <button onClick={() => { if (window.confirm("Cancel this appointment?")) changeStatus(a.id, "CANCELLED"); }} style={{ border: "1px solid #ecd2ce", borderRadius: 8, padding: "8px 10px", background: "#fff7f5", color: "#9a3528" }}>Cancel</button>
          </div> : <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", justifyContent: "flex-end" }}><small style={{ color: "#829087" }}>{a.status === "CANCELLED" ? "Cancelled" : a.status === "NO_SHOW" ? "Marked no-show" : "Completed"}</small>{a.status === "COMPLETED" && !a.payment && <select aria-label={"Record payment for " + a.customer.fullName} disabled={saving} defaultValue="" onChange={e => { if (e.target.value) void recordAppointmentPayment(a.id, e.target.value); }} style={{ ...field, width: "auto", padding: "7px 8px" }}><option value="">Collect payment…</option><option value="CASH">Cash · {money(a.pricePaise)}</option><option value="UPI">UPI · {money(a.pricePaise)}</option><option value="CARD">Card · {money(a.pricePaise)}</option></select>}</div>}
        </article>)}
      </section>


      <section style={{ ...card, marginTop: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <div><h2 style={{ margin: 0, fontSize: 19 }}>📒 Daily collections & expenses</h2><p style={{ margin: "5px 0 0", color: "#748278", fontSize: 13 }}>Reconcile money received and expenses recorded for the selected India-local day.</p></div>
          <input aria-label="Reconciliation date" type="date" value={reportDate} onChange={e => setReportDate(e.target.value)} style={{ ...field, width: "auto" }} />
        </div>
        {reconciliation && <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(145px,1fr))", gap: 10, marginTop: 14 }}>
            {[
              ["Collected", money(reconciliation.summary.collectedPaise)],
              ["Expenses", money(reconciliation.summary.expensePaise)],
              ["Net cash movement", money(reconciliation.summary.netCashMovementPaise)],
              ["Transactions", reconciliation.summary.transactionCount],
            ].map(([label, value]) => <div key={label} style={{ border: "1px solid #e5ebe6", borderRadius: 10, padding: 12 }}><small style={{ color: "#748278" }}>{label}</small><strong style={{ display: "block", fontSize: 20, marginTop: 5 }}>{value}</strong></div>)}
          </div>
          <p style={{ color: "#748278", fontSize: 12 }}>Collected: appointments {money(reconciliation.summary.appointmentCollectionsPaise)} + walk-ins {money(reconciliation.summary.walkInCollectionsPaise)}. Net cash movement is collections minus recorded expenses; it is not accounting profit.</p>
          <h3 style={{ fontSize: 15 }}>Tender summary</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 8 }}>
            {reconciliation.summary.byPaymentMethod.map(row => <div key={row.method} style={{ background: "#f7faf7", borderRadius: 8, padding: 10 }}><strong>{row.method}</strong><small style={{ display: "block", color: "#477552" }}>In {money(row.collectedPaise)}</small><small style={{ display: "block", color: "#9a6a2b" }}>Out {money(row.expensePaise)}</small></div>)}
          </div>
          <h3 style={{ fontSize: 15 }}>Collections ({reconciliation.collections.length})</h3>
          {!reconciliation.collections.length ? <small style={{ color: "#748278" }}>No recorded collections for this day.</small> : reconciliation.collections.map(item => <div key={item.id} style={{ display: "flex", justifyContent: "space-between", gap: 10, padding: "8px 0", borderBottom: "1px solid #edf1ed" }}><div><strong>{item.description}</strong><small style={{ display: "block", color: "#748278" }}>{item.type === "WALK_IN" ? "Walk-in" : "Appointment"} · {item.paymentMethod} · {item.receiptNumber}</small></div><strong>{money(item.amountPaise)}</strong></div>)}
          <h3 style={{ fontSize: 15 }}>Expenses ({reconciliation.expenses.length})</h3>
          {!reconciliation.expenses.length ? <small style={{ color: "#748278" }}>No expenses recorded for this day.</small> : reconciliation.expenses.map(item => <div key={item.id} style={{ display: "flex", justifyContent: "space-between", gap: 10, padding: "8px 0", borderBottom: "1px solid #edf1ed" }}><div><strong>{item.description}</strong><small style={{ display: "block", color: "#748278" }}>{item.category} · {item.paymentMethod || "Method not specified"}</small></div><strong>{money(item.amountPaise)}</strong></div>)}
        </>}
        <form onSubmit={createExpense} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 9, alignItems: "end", marginTop: 18, borderTop: "1px solid #e7eee8", paddingTop: 14 }}>
          <label style={{ fontSize: 13 }}>Expense description<input required maxLength={120} value={expenseForm.description} onChange={e => setExpenseForm({ ...expenseForm, description: e.target.value })} placeholder="e.g. Hair products" style={field} /></label>
          <label style={{ fontSize: 13 }}>Category<select value={expenseForm.category} onChange={e => setExpenseForm({ ...expenseForm, category: e.target.value })} style={field}><option>Supplies</option><option>Rent</option><option>Utilities</option><option>Staff</option><option>Maintenance</option><option>Other</option></select></label>
          <label style={{ fontSize: 13 }}>Amount (₹)<input required type="number" min="0.01" step="0.01" value={expenseForm.amount} onChange={e => setExpenseForm({ ...expenseForm, amount: e.target.value })} style={field} /></label>
          <label style={{ fontSize: 13 }}>Paid via<select value={expenseForm.paymentMethod} onChange={e => setExpenseForm({ ...expenseForm, paymentMethod: e.target.value })} style={field}><option value="CASH">Cash</option><option value="UPI">UPI</option><option value="CARD">Card</option></select></label>
          <button disabled={saving} style={{ border: 0, borderRadius: 8, padding: 11, background: "#214b36", color: "#fff" }}>Record expense</button>
        </form>
      </section>

      <section style={{ ...card, marginTop: 20 }}>
        <h2 style={{ marginTop: 0, fontSize: 19 }}>Customers & visit history</h2>
        <p style={{ color: "#748278", fontSize: 13 }}>Customers are matched by phone number within this shop. Walk-in receipts are linked when customer details are provided.</p>
        {!customers.length ? <p style={{ color: "#7a8980" }}>No customer visits recorded yet.</p> : <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 10 }}>
          {customers.map(customer => <button key={customer.id} onClick={() => void showCustomerHistory(customer.id)} style={{ textAlign: "left", border: "1px solid #e3ebe5", borderRadius: 10, padding: 12, background: customerHistory?.customer.id === customer.id ? "#f0f7f1" : "#fff", color: "#244735" }}>
            <strong>{customer.fullName}</strong><span style={{ display: "block", color: "#728077", fontSize: 12 }}>{customer.phone}</span><small style={{ color: "#68806f" }}>{customer.visitCount} visits · {customer.appointmentCount} appointments · {customer.walkInCount} walk-ins</small>
          </button>)}
        </div>}
        {customerHistory && <div style={{ marginTop: 16, borderTop: "1px solid #e7eee8", paddingTop: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}><div><h3 style={{ margin: 0 }}>{customerHistory.customer.fullName}</h3><small>{customerHistory.customer.phone} · {customerHistory.totalVisits} visits · Paid {money(customerHistory.totalPaidPaise)}</small></div><button onClick={() => setCustomerHistory(null)} style={{ border: "1px solid #cbd9ce", borderRadius: 8, padding: "6px 10px", background: "#fff", color: "#244735" }}>Close</button></div>
          {!customerHistory.visits.length ? <p>No history yet.</p> : customerHistory.visits.map(visit => <div key={visit.type + visit.id} style={{ padding: "10px 0", borderBottom: "1px solid #edf1ed" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}><strong>{visit.serviceName}</strong><strong>{money(visit.amountPaise)}</strong></div>
            <small style={{ color: "#748278" }}>{visit.type === "WALK_IN" ? "Walk-in" : "Appointment"} · {time(visit.occurredAt)} · {visit.status}{visit.staffName ? " · " + visit.staffName : ""}</small>
            <small style={{ display: "block", color: visit.payment ? "#477552" : "#9a6a2b" }}>{visit.payment ? "Paid " + visit.payment.paymentMethod + " · " + visit.payment.receiptNumber : "Payment not recorded"}</small>
          </div>)}
        </div>}
      </section>
      <section style={{ ...card, marginTop: 20 }}>
        <div><p style={{ margin: "0 0 4px", color: "#66836f", fontSize: 11, fontWeight: 700, letterSpacing: 1.5 }}>PILOT FEEDBACK</p><h2 style={{ margin: 0, fontSize: 19 }}>Help us improve WENORAQ</h2><p style={{ color: "#748278", fontSize: 13 }}>Tell us what worked or where you got stuck. Please don&apos;t include customer names, phone numbers or payment details.</p></div>
        {feedbackSent ? <p role="status" style={{ color: "#28613d", background: "#f0f8f1", padding: 12, borderRadius: 9 }}>Thanks — your feedback has been sent to the WENORAQ product team.</p> : <form onSubmit={submitFeedback} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 10, alignItems: "end" }}>
          <label>What is this about?<select value={feedback.category} onChange={e => setFeedback({ ...feedback, category: e.target.value })} style={field}><option value="GENERAL">General experience</option><option value="SETUP">Shop setup</option><option value="BOOKING">Appointments & walk-ins</option><option value="PAYMENTS">Payments & reconciliation</option><option value="BUG">Something is not working</option><option value="IDEA">Feature idea</option></select></label>
          <label>How was your experience?<select value={feedback.rating} onChange={e => setFeedback({ ...feedback, rating: Number(e.target.value) })} style={field}><option value={5}>5 · Excellent</option><option value={4}>4 · Good</option><option value={3}>3 · Okay</option><option value={2}>2 · Poor</option><option value={1}>1 · Very poor</option></select></label>
          <label style={{ gridColumn: "1 / -1" }}>What should we know? (optional)<textarea maxLength={1000} rows={3} value={feedback.comment} onChange={e => setFeedback({ ...feedback, comment: e.target.value })} placeholder="What were you trying to do? What happened?" style={{ ...field, resize: "vertical" }} /></label>
          <button disabled={saving} style={{ border: 0, borderRadius: 8, padding: 12, background: "#214b36", color: "#fff", fontWeight: 700, justifySelf: "start" }}>{saving ? "Sending…" : "Send feedback"}</button>
        </form>}
      </section>
    </main>
  );
}
