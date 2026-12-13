import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SignOutButton } from "./sign-out-button";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) redirect("/login");

  const email = typeof data.claims.email === "string" ? data.claims.email : "Signed-in user";

  return (
    <main className="auth-shell">
      <Link className="brand auth-brand" href="/"><span className="brand-mark">W</span><span>WENORAQ</span></Link>
      <section className="auth-panel dashboard-panel">
        <p className="auth-eyebrow">AUTHENTICATED SESSION</p>
        <h1>You’re <em>signed in.</em></h1>
        <p className="auth-intro">Supabase Auth successfully verified this session.</p>
        <div className="identity-card">
          <span>AUTHENTICATED ACCOUNT</span>
          <strong>{email}</strong>
          <small>WENORAQ tenant membership and role checks are a separate authorization step.</small>
        </div>
        <SignOutButton />
      </section>
    </main>
  );
}
