import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { DEMO_COOKIE_NAME } from "@/lib/demo-auth";
export async function POST() {
  const cookieStore = await cookies();
  const wasDemoSession = Boolean(cookieStore.get(DEMO_COOKIE_NAME)?.value);
  const response = NextResponse.json({ success: true, wasDemoSession });
  response.cookies.set(DEMO_COOKIE_NAME, "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 0 });
  return response;
}
