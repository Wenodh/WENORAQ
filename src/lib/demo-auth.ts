import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
export const DEMO_COOKIE_NAME = "wenoraq_demo_session";
export const DEMO_SESSION_MAX_AGE = 60 * 60 * 8;
type DemoRole = "ADMIN" | "USER";
type DemoUser = { email: string; role: DemoRole; name: string };
function secret() {
  const value = process.env.DEMO_SESSION_SECRET;
  return value && value.length >= 32 ? value : null;
}
function equal(left: string, right: string) {
  const a = Buffer.from(left); const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}
function signature(payload: string, key: string) {
  return createHmac("sha256", key).update(payload).digest("base64url");
}
export function authenticateDemoUser(email: string, password: string): DemoUser | null {
  const normalized = email.trim().toLowerCase();
  const users: Array<DemoUser & { password?: string }> = [
    { email: process.env.DEMO_ADMIN_EMAIL ?? "", password: process.env.DEMO_ADMIN_PASSWORD, role: "ADMIN", name: "Demo Admin" },
    { email: process.env.DEMO_USER_EMAIL ?? "", password: process.env.DEMO_USER_PASSWORD, role: "USER", name: "Demo User" },
  ];
  return users.find((user) => user.email && user.password &&
    equal(user.email.toLowerCase(), normalized) && equal(user.password, password)) ?? null;
}
export function createDemoSession(user: DemoUser) {
  const key = secret();
  if (!key) throw new Error("DEMO_SESSION_SECRET must be configured (minimum 32 characters).");
  const payload = Buffer.from(JSON.stringify({
    email: user.email, role: user.role, name: user.name,
    exp: Math.floor(Date.now() / 1000) + DEMO_SESSION_MAX_AGE,
  })).toString("base64url");
  return `${payload}.${signature(payload, key)}`;
}
export function verifyDemoSession(token?: string | null) {
  const key = secret();
  if (!key || !token) return null;
  const [payload, supplied, extra] = token.split(".");
  if (!payload || !supplied || extra || !equal(signature(payload, key), supplied)) return null;
  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      email: string; role: DemoRole; name: string; exp: number;
    };
    if (session.exp <= Math.floor(Date.now() / 1000)) return null;
    const allowedEmail = session.role === "ADMIN" ? process.env.DEMO_ADMIN_EMAIL : process.env.DEMO_USER_EMAIL;
    if (!allowedEmail || session.email.toLowerCase() !== allowedEmail.toLowerCase()) return null;
    return session;
  } catch { return null; }
}
