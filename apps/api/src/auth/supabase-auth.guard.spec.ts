import { strict as assert } from "node:assert";
import { test } from "node:test";
import {
  ExecutionContext,
  UnauthorizedException,
} from "@nestjs/common";
import { SupabaseAuthGuard } from "./supabase-auth.guard";
import { SupabaseAuthService } from "./supabase-auth.service";

function createContext(request: { headers: { authorization?: string | string[] }; user?: { sub: string; email?: string } }): ExecutionContext {
  return {
    getType: () => "http",
    switchToHttp: () => ({ getRequest: () => request }),
  } as unknown as ExecutionContext;
}

function createGuard(verifyAccessToken: (token: string) => Promise<{ id: string; email?: string } | null>) {
  return new SupabaseAuthGuard({
    verifyAccessToken,
  } as unknown as SupabaseAuthService);
}

test("rejects missing and malformed bearer authorization headers", async () => {
  const guard = createGuard(async () => null);
  for (const authorization of [undefined, ["Bearer token"], "Basic token", "Bearer one two"]) {
    const request = { headers: { authorization } };
    await assert.rejects(
      guard.canActivate(createContext(request)),
      (error: unknown) => error instanceof UnauthorizedException,
    );
  }
});

test("rejects invalid or expired Supabase access tokens", async () => {
  const guard = createGuard(async () => null);
  const request = { headers: { authorization: "Bearer invalid-token" } };
  await assert.rejects(
    guard.canActivate(createContext(request)),
    (error: unknown) => error instanceof UnauthorizedException,
  );
});

test("maps a verified Supabase subject to the principal used by tenant context", async () => {
  const guard = createGuard(async (token) => {
    assert.equal(token, "verified-token");
    return { id: "auth-user-123", email: "person@example.com" };
  });
  const request: Parameters<typeof createContext>[0] = {
    headers: { authorization: "Bearer verified-token" },
  };

  assert.equal(await guard.canActivate(createContext(request)), true);
  assert.deepEqual(request.user, {
    sub: "auth-user-123",
    authSubject: "auth-user-123",
    email: "person@example.com",
  });
});
