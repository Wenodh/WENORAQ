import type { Metadata } from "next";
import Link from "next/link";
import { ForgotPasswordForm } from "./forgot-password-form";

export const metadata: Metadata = { title: "Reset password" };

export default function ForgotPasswordPage() {
  return (
    <main className="auth-shell">
      <Link className="brand auth-brand" href="/"><span className="brand-mark">W</span><span>WENORAQ</span></Link>
      <section className="auth-panel">
        <p className="auth-eyebrow">ACCOUNT RECOVERY</p>
        <h1>Reset your <em>password.</em></h1>
        <p className="auth-intro">We’ll send a secure password-reset link to your email address.</p>
        <ForgotPasswordForm />
      </section>
      <p className="auth-footer"><Link href="/login">← Back to sign in</Link></p>
    </main>
  );
}
