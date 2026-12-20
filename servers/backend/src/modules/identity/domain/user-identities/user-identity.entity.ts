import { type BaseEntity } from "@/shared-kernel/domain/entities/base-entity";
import { type AuthProvider } from "./value-objects/auth-provider";

export type UserIdentity = BaseEntity & {
  readonly userId: string;
  readonly provider: AuthProvider;
  readonly providerUserId: string;
};

export type UserIdentityInput = Omit<UserIdentity, keyof BaseEntity>;

export function createUserIdentity(id: string, input: UserIdentityInput, now: Date): UserIdentity {
  return { ...input, id, createdAt: now, updatedAt: now, deletedAt: null };
}
