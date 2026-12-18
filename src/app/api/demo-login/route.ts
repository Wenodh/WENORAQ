import { NextResponse } from "next/server";
import { authenticateDemoUser, createDemoSession, DEMO_COOKIE_NAME, DEMO_SESSION_MAX_AGE } from "@/lib/demo-auth";
export async function POST(request: Request) {
  if (process.env.DEMO_LOGIN_ENABLED !== "true") return NextResponse.json({ error: "Demo login is disabled." }, { status: 404 });
  try {
    const body = await request.json() as { email?: string; password?: string };
    const user = authenticateDemoUser(body.email ?? "", body.password ?? "");
    if (!user) return NextResponse.json({ error: "Invalid demo credentials." }, { status: 401 });
    const response = NextResponse.json({ success: true });
    response.cookies.set(DEMO_COOKIE_NAME, createDemoSession(user), {
      httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: DEMO_SESSION_MAX_AGE,
    });
    return response;
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Demo login is unavailable." }, { status: 503 });
  }
}
