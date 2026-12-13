import type { Metadata } from "next";
import { LoginForm } from "./login-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your WENORAQ account.",
};

export default function LoginPage() {
  return (
    <main className="auth-shell">
      <a className="brand auth-brand" href="/"><span className="brand-mark">W</span><span>WENORAQ</span></a>
      <section className="auth-panel">
        <p className="auth-eyebrow">YOUR ACCOMMODATION, CONNECTED</p>
        <h1>Welcome <em>back.</em></h1>
        <p className="auth-intro">Sign in to continue to your WENORAQ workspace.</p>
        <LoginForm />
      </section>
      <p className="auth-footer"><a href="/">← Back to WENORAQ</a></p>
    </main>
  );
}
