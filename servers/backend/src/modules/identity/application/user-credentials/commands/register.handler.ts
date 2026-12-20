import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { UnitOfWork } from "@/shared-kernel/application/contracts/outbound/unit-of-work";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { createPassword } from "@/shared-kernel/domain/value-objects/password";
import { UserCredentialError } from "../../../domain/user-credentials/errors/user-credential.error";
import type { UserCredentialRepository } from "../../../domain/user-credentials/user-credential-repository";
import { createUserCredential } from "../../../domain/user-credentials/user-credential.entity";
import type { PasswordHasher } from "../../common/contracts/outbound/password-hasher";
import type { RegisterRequest } from "../../common/dtos/request/register.request";
import type { RegisterResponse } from "../../common/dtos/response/register.response";
import type { createCreateNewUserHandler } from "../../users/commands/create-new-user.handler";

export function createRegisterHandler(
  unitOfWork: UnitOfWork,
  createNewUser: ReturnType<typeof createCreateNewUserHandler>,
  passwordHasher: PasswordHasher,
  credentials: UserCredentialRepository,
  clock: Clock,
) {
  return {
    async handleAsync(
      { password, confirmPassword, ...account }: RegisterRequest,
      signal?: AbortSignal,
    ): Promise<RegisterResponse> {
      if (password !== confirmPassword) {
        throw new ErrorException(UserCredentialError.passwordMismatch);
      }

      const passwordHash = await passwordHasher.hashAsync(createPassword(password), signal);

      return unitOfWork.runAsync(async () => {
        const { userId } = await createNewUser.handleAsync(account, signal);

        await credentials.addAsync(
          createUserCredential(crypto.randomUUID(), { userId, passwordHash }, clock.now()),
          signal,
        );

        return { userId, token: "" };
      }, signal);
    },
  };
}
