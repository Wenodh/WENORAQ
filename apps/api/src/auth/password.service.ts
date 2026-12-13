import { BadRequestException, Injectable } from "@nestjs/common";
import { Algorithm, hash, verify } from "@node-rs/argon2";

/** Argon2id parameters aligned with the OWASP baseline. */
const ARGON2_OPTIONS = {
  algorithm: Algorithm.Argon2id,
  memoryCost: 19_456,
  timeCost: 2,
  parallelism: 1,
  outputLen: 32,
} as const;

const MIN_PASSWORD_LENGTH = 12;
const MAX_PASSWORD_LENGTH = 128;

@Injectable()
export class PasswordService {
  async hashPassword(password: string): Promise<string> {
    this.assertPassword(password);
    return hash(password, ARGON2_OPTIONS);
  }

  /**
   * Malformed stored hashes fail closed. Login callers must use the same
   * public failure response for unknown users and incorrect passwords.
   */
  async verifyPassword(password: string, encodedHash: string): Promise<boolean> {
    if (
      typeof password !== "string" ||
      Array.from(password).length > MAX_PASSWORD_LENGTH ||
      typeof encodedHash !== "string" ||
      encodedHash.length === 0
    ) {
      return false;
    }

    try {
      return await verify(encodedHash, password);
    } catch {
      return false;
    }
  }

  private assertPassword(password: string): void {
    if (typeof password !== "string") {
      throw new BadRequestException("Password must be a string.");
    }

    const length = Array.from(password).length;
    if (length < MIN_PASSWORD_LENGTH || length > MAX_PASSWORD_LENGTH) {
      throw new BadRequestException(
        `Password must contain between ${MIN_PASSWORD_LENGTH} and ${MAX_PASSWORD_LENGTH} characters.`,
      );
    }
  }
}
