import { strict as assert } from "node:assert";
import { test } from "node:test";
import {
  ExecutionContext,
  ForbiddenException,
  UnauthorizedException,
} from "@nestjs/common";
import { AccountStatus } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { WenoraqIdentityGuard } from "./wenoraq-identity.guard";

function createContext(request: {
  user?: { sub: string; authSubject?: string; email?: string };
}): ExecutionContext {
  return {
    switchToHttp: () => ({ getRequest: () => request }),
  } as unknown as ExecutionContext;
}

function createGuard(findUnique: (args: unknown) => Promise<unknown>) {
  const prisma = {
    user: { findUnique },
  } as unknown as PrismaService;
  return new WenoraqIdentityGuard(prisma);
}

test("requires the external subject set by SupabaseAuthGuard", async () => {
  const guard = createGuard(async () => null);
  const request = { user: { sub: "spoofable-or-internal-id" } };

  await assert.rejects(
    guard.canActivate(createContext(request)),
    (error: unknown) => error instanceof UnauthorizedException,
  );
});

test("rejects authenticated Supabase users without a WENORAQ identity", async () => {
  let query: unknown;
  const guard = createGuard(async (args) => {
    query = args;
    return null;
  });
  const request = { user: { sub: "auth-subject", authSubject: "auth-subject" } };

  await assert.rejects(
    guard.canActivate(createContext(request)),
    (error: unknown) => error instanceof ForbiddenException,
  );
  assert.deepEqual(query, {
    where: { authSubject: "auth-subject" },
    select: { id: true, status: true },
  });
});

test("rejects suspended WENORAQ users", async () => {
  const guard = createGuard(async () => ({
    id: "internal-user",
    status: AccountStatus.SUSPENDED,
  }));
  const request = { user: { sub: "auth-subject", authSubject: "auth-subject" } };

  await assert.rejects(
    guard.canActivate(createContext(request)),
    (error: unknown) => error instanceof ForbiddenException,
  );
});

test("replaces the request subject with the internal WENORAQ user ID", async () => {
  const guard = createGuard(async () => ({
    id: "internal-user",
    status: AccountStatus.ACTIVE,
  }));
  const request = {
    user: {
      sub: "auth-subject",
      authSubject: "auth-subject",
      email: "verified@example.com",
    },
  };

  assert.equal(await guard.canActivate(createContext(request)), true);
  assert.deepEqual(request.user, {
    sub: "internal-user",
    authSubject: "auth-subject",
    email: "verified@example.com",
  });
});
