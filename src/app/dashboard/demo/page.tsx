import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DEMO_COOKIE_NAME, verifyDemoSession } from "@/lib/demo-auth";
import { SignOutButton } from "../sign-out-button";
const appointments = [
  { time: "09:30 AM", customer: "Rahul Sharma", service: "Classic Haircut", staff: "Arjun", status: "Confirmed" },
  { time: "10:15 AM", customer: "Amit Kumar", service: "Beard Trim", staff: "Kiran", status: "In progress" },
  { time: "11:00 AM", customer: "Sandeep Reddy", service: "Haircut + Beard", staff: "Rohan", status: "Confirmed" },
  { time: "12:30 PM", customer: "Vikram Rao", service: "Hair Wash", staff: "Arjun", status: "Upcoming" },
];
export default async function DemoWorkspacePage() {
  const cookieStore = await cookies();
  const session = process.env.DEMO_LOGIN_ENABLED === "true"
    ? verifyDemoSession(cookieStore.get(DEMO_COOKIE_NAME)?.value)
    : null;
  if (!session) redirect("/login");
  return (
    <main className="auth-shell">
      <Link className="brand auth-brand" href="/"><span className="brand-mark">W</span><span>WENORAQ</span></Link>
      <section className="auth-panel dashboard-panel" style={{ maxWidth: 900 }}>
        <p className="auth-eyebrow">READ-ONLY DEMO WORKSPACE · {session.role}</p>
        <h1>WENORAQ <em>Barber Shop.</em></h1>
        <p className="auth-intro">Signed in as {session.name} ({session.email}). This isolated workspace contains sample data only.</p>
        <div className="identity-card"><span>DEMO BUSINESS</span><strong>WENORAQ Demo Barber Shop</strong><small>Hyderabad · Barber shop · Sample workspace</small></div>
        <div className="identity-card"><span>TODAY AT A GLANCE</span>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 16 }}>
            <div><strong>12</strong><small>Appointments</small></div><div><strong>₹4,850</strong><small>Revenue (sample)</small></div><div><strong>3</strong><small>Staff members</small></div>
          </div>
        </div>
        <div className="identity-card"><span>SAMPLE APPOINTMENTS</span>
          {appointments.map((item) => <div key={item.time} style={{ display: "grid", gridTemplateColumns: "90px 1fr 1fr", gap: 12, padding: "12px 0", borderBottom: "1px solid var(--border, #333)" }}>
            <strong>{item.time}</strong><div><strong>{item.customer}</strong><small>{item.service} · {item.staff}</small></div><small>{item.status}</small>
          </div>)}
        </div>
        <p className="auth-terms">Demo access is read-only and does not call the production API. Other credentials continue through normal Supabase authentication.</p>
        <SignOutButton />
      </section>
    </main>
  );
}
