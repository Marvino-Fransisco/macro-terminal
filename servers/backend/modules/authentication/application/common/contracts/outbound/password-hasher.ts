import { Password } from "@/shared-kernel/domain/value-objects/password";

export interface PasswordHasher {
  hash(password: Password): Promise<string>;
  verify(password: Password, hashedPassword: string): Promise<boolean>;
}
