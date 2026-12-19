import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { BusinessOnboardingForm } from "./business-onboarding-form";

export const dynamic = "force-dynamic";

export default async function BusinessOnboardingPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) redirect("/login");

  return (
    <main className="auth-shell">
      <Link className="brand auth-brand" href="/"><span className="brand-mark">W</span><span>WENORAQ</span></Link>
      <section className="auth-panel">
        <p className="auth-eyebrow">GET STARTED</p>
        <h1>Create your <em>business.</em></h1>
        <p className="auth-intro">Create your workspace in a few seconds. For barber shops, WENORAQ prepares a starter service menu that you can edit at any time.</p>
        <BusinessOnboardingForm />
      </section>
    </main>
  );
}
