"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function SignOutButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function signOut() {
    setBusy(true);
    const demoResponse = await fetch("/api/demo-logout", { method: "POST" }).catch(() => null);
    const demoResult = demoResponse?.ok ? await demoResponse.json().catch(() => null) : null;
    if (demoResult?.wasDemoSession) {
      router.replace("/login");
      router.refresh();
      return;
    }

    const supabase = createClient();
    const { error } = await supabase.auth.signOut();
    if (error) {
      setBusy(false);
      return;
    }
    router.replace("/login");
    router.refresh();
  }

  return <button className="auth-submit" type="button" onClick={signOut} disabled={busy}>{busy ? "Signing out…" : "Sign out"} <span>→</span></button>;
}
