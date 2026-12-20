import type { BaseEntity } from "@/shared-kernel/domain/entities/base-entity";

export type UserCredential = BaseEntity & {
  readonly userId: string;
  readonly passwordHash: string;
};

export type UserCredentialInput = Omit<UserCredential, keyof BaseEntity>;

export function createUserCredential(
  id: string,
  input: UserCredentialInput,
  now: Date,
): UserCredential {
  return { ...input, id, createdAt: now, updatedAt: now, deletedAt: null };
}
