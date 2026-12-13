import { strict as assert } from "node:assert";
import { test } from "node:test";
import { PasswordService } from "./password.service";

const service = new PasswordService();

test("hashes passwords using an encoded Argon2id hash", async () => {
  const encoded = await service.hashPassword("correct horse battery staple");
  assert.match(encoded, /^\$argon2id\$/);
});

test("verifies the original password and rejects a different password", async () => {
  const encoded = await service.hashPassword("correct horse battery staple");
  assert.equal(await service.verifyPassword("correct horse battery staple", encoded), true);
  assert.equal(await service.verifyPassword("different password value", encoded), false);
});

test("uses a fresh salt for each password hash", async () => {
  const first = await service.hashPassword("correct horse battery staple");
  const second = await service.hashPassword("correct horse battery staple");
  assert.notEqual(first, second);
});

test("rejects passwords outside the configured length policy", async () => {
  await assert.rejects(() => service.hashPassword("short"), /between 12 and 128/);
  await assert.rejects(() => service.hashPassword("x".repeat(129)), /between 12 and 128/);
});

test("fails closed for malformed hashes and oversized candidates", async () => {
  assert.equal(await service.verifyPassword("some password", "not-a-hash"), false);
  assert.equal(await service.verifyPassword("x".repeat(129), "$argon2id$invalid"), false);
});
