import { Entity } from "@/shared-kernel/domain/entities/base-entity";
import { AuthProvider } from "./value-objects/auth-provider";

export type UserIdentity = Entity & {
  userId: string;
  provider: AuthProvider;
  providerUserId: string;
}

export type UserIdentityInput = Omit<UserIdentity, keyof Entity>;
