"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { Provider } from "@supabase/supabase-js";
import { getEnabledOAuthProviders } from "@/lib/supabase/providers";

type Mode = "sign-in" | "sign-up";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<Mode>("sign-in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const providers = getEnabledOAuthProviders();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    setError("");

    try {
      if (mode === "sign-in") {
        const demoResponse = await fetch("/api/demo-login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim(), password }),
        });
        if (demoResponse.ok) {
          router.replace("/dashboard/demo");
          router.refresh();
          return;
        }
        if (demoResponse.status === 401) {
          // Not a demo account: continue with regular Supabase authentication.
        } else if (demoResponse.status !== 404 && demoResponse.status !== 503) {
          const result = await demoResponse.json().catch(() => ({}));
          throw new Error(result.error ?? "Demo sign-in failed.");
        }
      }

      const supabase = createClient();
      if (mode === "sign-up") {
        const { data, error: authError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
          },
        });
        if (authError) throw authError;
        if (data.session) {
          router.replace("/dashboard");
          router.refresh();
        } else {
          setMessage("Check your inbox to confirm your email address before signing in.");
        }
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (authError) throw authError;
        const next = searchParams.get("next");
        router.replace(next?.startsWith("/") && !next.startsWith("//") ? next : "/dashboard");
        router.refresh();
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Authentication failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function signInWithProvider(provider: string) {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithOAuth({
        provider: provider as Provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
        },
      });
      if (authError) throw authError;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not start social sign-in.");
      setBusy(false);
    }
  }

  return (
    <div className="auth-form-wrap">
      <div className="auth-mode-switch" role="tablist" aria-label="Authentication mode">
        <button type="button" role="tab" aria-selected={mode === "sign-in"} className={mode === "sign-in" ? "active" : ""} onClick={() => { setMode("sign-in"); setError(""); setMessage(""); }}>Sign in</button>
        <button type="button" role="tab" aria-selected={mode === "sign-up"} className={mode === "sign-up" ? "active" : ""} onClick={() => { setMode("sign-up"); setError(""); setMessage(""); }}>Create account</button>
      </div>

      <form className="auth-form" onSubmit={submit}>
        <label htmlFor="email">Email address</label>
        <input id="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@company.com" />
        <label htmlFor="password">Password</label>
        <input id="password" type="password" autoComplete={mode === "sign-in" ? "current-password" : "new-password"} required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" />
        {mode === "sign-in" && <a className="auth-forgot" href="/forgot-password">Forgot password?</a>}
        <button className="auth-submit" type="submit" disabled={busy}>{busy ? "Please wait…" : mode === "sign-in" ? "Sign in" : "Create account"} <span>→</span></button>
      </form>

      {providers.length > 0 && (
        <>
          <div className="auth-divider"><span>OR CONTINUE WITH</span></div>
          <div className="oauth-list">
            {providers.map((provider) => (
              <button key={provider.id} type="button" className="oauth-button" disabled={busy} onClick={() => signInWithProvider(provider.id)}>
                Continue with {provider.label}
              </button>
            ))}
          </div>
        </>
      )}

      {message && <p className="auth-message" role="status">{message}</p>}
      {(error || searchParams.get("authError")) && <p className="auth-error" role="alert">{error || searchParams.get("authError")}</p>}
      <p className="auth-terms">By continuing, you agree to use WENORAQ in accordance with your organisation’s access policies.</p>
    </div>
  );
}
