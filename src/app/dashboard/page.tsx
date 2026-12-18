import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SignOutButton } from "./sign-out-button";
import { cookies } from "next/headers";
import { DEMO_COOKIE_NAME, verifyDemoSession } from "@/lib/demo-auth";

export const dynamic = "force-dynamic";

type Business = { id: string; name: string; slug: string; membershipStatus: string; businessType?: "ACCOMMODATION" | "BARBER_SHOP" };

export default async function DashboardPage() {
  const cookieStore = await cookies();
  if (process.env.DEMO_LOGIN_ENABLED === "true" && verifyDemoSession(cookieStore.get(DEMO_COOKIE_NAME)?.value)) redirect("/dashboard/demo");

  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) redirect("/login");

  const email = typeof data.claims.email === "string" ? data.claims.email : "Signed-in user";
  const { data: sessionData } = await supabase.auth.getSession();
  let businesses: Business[] = [];
  let businessStatus: "ready" | "unavailable" = "unavailable";

  if (sessionData.session?.access_token) {
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000";
      const response = await fetch(`${apiBase}/api/v1/onboarding/status`, {
        headers: { Authorization: `Bearer ${sessionData.session.access_token}` },
        cache: "no-store",
      });
      if (response.ok) {
        const result = await response.json() as { businesses?: Business[] };
        businesses = result.businesses ?? [];
        businessStatus = "ready";
      }
    } catch {
      // Keep the authenticated shell usable if the API is temporarily unavailable.
    }
  }

  return (
    <main className="auth-shell">
      <Link className="brand auth-brand" href="/"><span className="brand-mark">W</span><span>WENORAQ</span></Link>
      <section className="auth-panel dashboard-panel">
        <p className="auth-eyebrow">WENORAQ WORKSPACE</p>
        <h1>{businesses.length ? <>Your <em>business.</em></> : <>You’re <em>signed in.</em></>}</h1>
        <p className="auth-intro">
          {businesses.length
            ? "Your active business memberships are connected to this account."
            : businessStatus === "ready"
              ? "Your Supabase identity is verified. Create your first WENORAQ business to get started."
              : "We couldn't verify your business access right now. Please retry in a moment."}
        </p>
        <div className="identity-card">
          <span>AUTHENTICATED ACCOUNT</span>
          <strong>{email}</strong>
          <small>Authentication and business membership are separate. WENORAQ verifies membership before granting business access.</small>
        </div>
        {businesses.length ? (
          <div className="identity-card">
            <span>ACTIVE BUSINESS MEMBERSHIPS</span>
            {businesses.map((business) => (
              <div key={business.id}>
                <strong>{business.name}</strong>
                <small>{business.businessType === "BARBER_SHOP" ? "Barber shop / salon" : "Accommodation"} · {business.slug} · {business.membershipStatus.toLowerCase()}</small>
                {business.businessType === "BARBER_SHOP" && (
                  <Link className="button button-primary" href={"/dashboard/barber-shop/" + business.id}>Open barber shop <span>→</span></Link>
                )}
              </div>
            ))}
            <small>Each workspace is isolated by its verified tenant membership.</small>
          </div>
        ) : businessStatus === "ready" ? (
          <Link className="button button-primary" href="/onboarding/business">Set up your business <span>→</span></Link>
        ) : (
          <p className="form-error" role="status">Business access is temporarily unavailable. Refresh this page to retry.</p>
        )}
        <SignOutButton />
      </section>
    </main>
  );
}
