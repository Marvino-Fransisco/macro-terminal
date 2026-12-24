import { createDrizzleUnitOfWork } from "@/platform/persistence/drizzle-unit-of-work";
import type { Database } from "@/platform/persistence/postgres/postgres.connection";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { IdentityAccounts } from "../api/public/identity-accounts";
import { createIdentityModule } from "../api/public/identity.module";
import { createRegisterHandler } from "../application/user-credentials/commands/register.handler";
import { createCreateNewUserHandler } from "../application/users/commands/create-new-user.handler";
import { argon2PasswordHasher } from "./argon2/argon2-password-hasher";
import { createUserCredentialRepository } from "./postgresql/user-credentials/repositories/user-credential-repository";
import { createUserRepository } from "./postgresql/users/repositories/user-repository";

export function composeIdentityModule(db: Database, clock: Clock): IdentityAccounts {
  const createNewUser = createCreateNewUserHandler(createUserRepository(db), clock);

  return createIdentityModule(
    createRegisterHandler(
      createDrizzleUnitOfWork(db),
      createNewUser,
      argon2PasswordHasher,
      createUserCredentialRepository(db),
      clock,
    ),
  );
}
