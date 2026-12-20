import { type Password } from "@/shared-kernel/domain/value-objects/password";

export interface PasswordHasher {
  hashAsync(password: Password, signal?: AbortSignal): Promise<string>;
  verifyAsync(password: Password, hashedPassword: string, signal?: AbortSignal): Promise<boolean>;
}
