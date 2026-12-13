import { strict as assert } from "node:assert";
import { test } from "node:test";
import {
  BadRequestException,
  ExecutionContext,
  ForbiddenException,
  UnauthorizedException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import {
  TenantAwareRequest,
  TenantContextGuard,
} from "./tenant-context.guard";

function createContext(request: TenantAwareRequest): ExecutionContext {
  return {
    switchToHttp: () => ({ getRequest: () => request }),
  } as unknown as ExecutionContext;
}

function createGuard(findFirst: (args: unknown) => Promise<unknown>) {
  const prisma = {
    tenantMembership: { findFirst },
  } as unknown as PrismaService;
  return new TenantContextGuard(prisma);
}

test("rejects requests without an authenticated principal", async () => {
  const guard = createGuard(async () => null);
  const request = {
    headers: { "x-tenant-id": "tenant-a" },
  } as unknown as TenantAwareRequest;

  await assert.rejects(
    guard.canActivate(createContext(request)),
    (error: unknown) => error instanceof UnauthorizedException,
  );
});

test("requires exactly one tenant selector", async () => {
  const guard = createGuard(async () => null);
  const request = {
    user: { sub: "user-a" },
    headers: { "x-tenant-id": ["tenant-a", "tenant-b"] },
  } as unknown as TenantAwareRequest;

  await assert.rejects(
    guard.canActivate(createContext(request)),
    (error: unknown) => error instanceof BadRequestException,
  );
});

test("rejects users without an active tenant membership", async () => {
  let query: unknown;
  const guard = createGuard(async (args) => {
    query = args as typeof query;
    return null;
  });
  const request = {
    user: { sub: "user-a" },
    headers: { "x-tenant-id": "tenant-a" },
  } as unknown as TenantAwareRequest;

  await assert.rejects(
    guard.canActivate(createContext(request)),
    (error: unknown) => error instanceof ForbiddenException,
  );
  assert.ok(query);
});

test("sets tenant context only after active membership is verified", async () => {
  let query: { where?: { tenantId?: string; userId?: string; status?: string; user?: { is?: { status?: string } }; tenant?: { is?: { status?: string } } } } | undefined;
  const guard = createGuard(async (args) => {
    query = args as typeof query;
    return { tenantId: "tenant-a" };
  });
  const request = {
    user: { sub: "user-a" },
    headers: { "x-tenant-id": "tenant-a" },
  } as unknown as TenantAwareRequest;

  assert.equal(await guard.canActivate(createContext(request)), true);
  assert.deepEqual(request.tenant, { id: "tenant-a" });
  assert.equal(query?.where?.tenantId, "tenant-a");
  assert.equal(query?.where?.userId, "user-a");
  assert.equal(query?.where?.status, "ACTIVE");
  assert.equal(query?.where?.user?.is?.status, "ACTIVE");
  assert.equal(query?.where?.tenant?.is?.status, "ACTIVE");
});
