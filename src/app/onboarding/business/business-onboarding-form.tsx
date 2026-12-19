"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function BusinessOnboardingForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [businessType, setBusinessType] = useState<"ACCOMMODATION" | "BARBER_SHOP">("BARBER_SHOP");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const supabase = createClient();
      const { data, error: sessionError } = await supabase.auth.getSession();
      if (sessionError || !data.session?.access_token) {
        throw new Error("Your session has expired. Please sign in again.");
      }

      const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000";
      const response = await fetch(`${apiBase}/api/v1/onboarding/business`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${data.session.access_token}`,
        },
        body: JSON.stringify({ name: name.trim(), businessType }),
      });
      const result = await response.json();
      if (!response.ok) {
        const message = Array.isArray(result.message) ? result.message.join(" ") : result.message;
        throw new Error(message ?? "We couldn't create your business.");
      }
      if (businessType === "BARBER_SHOP" && result.tenant?.id) {
        router.replace("/dashboard/barber-shop/" + result.tenant.id);
      } else {
        router.replace("/dashboard");
      }
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="auth-form" onSubmit={submit}>
      <label htmlFor="business-name">Business name</label>
      <input
        id="business-name"
        name="name"
        autoComplete="organization"
        maxLength={100}
        minLength={2}
        required
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder={businessType === "BARBER_SHOP" ? "e.g. Wenodh Barber Studio" : "e.g. Acme Living"}
      />
      <label htmlFor="business-type">Business type</label>
      <select id="business-type" name="businessType" value={businessType} onChange={(event) => setBusinessType(event.target.value as "ACCOMMODATION" | "BARBER_SHOP")}>
        <option value="ACCOMMODATION">PG, hostel or co-living</option>
        <option value="BARBER_SHOP">Barber shop or salon</option>
      </select>
      <div className="identity-card">
        <span>YOUR FIRST WORKSPACE</span>
        <strong>{businessType === "BARBER_SHOP" ? "💈 Barber shop starter setup" : "🏡 Accommodation workspace"}</strong>
        <small>{businessType === "BARBER_SHOP" ? "We’ll add an editable starter service menu and take you straight to your shop dashboard. Add your team and adjust prices when you’re ready." : "Your accommodation workspace will be created. Property and resident setup can follow."}</small>
      </div>
      <p className="auth-intro">You can change service names, durations and prices after setup. No payments or subscriptions are required to create the workspace.</p>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button button-primary" type="submit" disabled={loading}>
        {loading ? "Creating business…" : "Create business"}
      </button>
    </form>
  );
}
