import { CreateNewUserRequest } from "@/modules/user/application/common/dtos/request/create-new-user.request";
import { UserUseCase } from "@/modules/user/application/common/contracts/inbound/user";
import { AuthenticationUseCase } from "../contracts/inbound/authentication";
import { PasswordHasher } from "../contracts/outbound/password-hasher";
import { UserCredentialRepository } from "../../../domain/user-credentials/user-credential-repository";
import { RegisterRequest } from "../dtos/request/register.request";
import { RegisterResponse } from "../dtos/response/register.response";
import { createPassword } from "@/shared-kernel/domain/value-objects/password";
import { UnitOfWork } from "@/shared-kernel/application/contracts/outbound/unit-of-work";
import { createUserCredential } from "../../../domain/user-credentials/user-credential.entity";
import { ConfirmPasswordMismatchError } from "../../../domain/shared/errors/confirm-password-mismatch.error";

export function createAuthenticationUseCase(
  unitOfWork: UnitOfWork,
  userUseCase: UserUseCase,
  passwordHasher: PasswordHasher,
  authenticationRepository: UserCredentialRepository,
): AuthenticationUseCase {
  return {
    async register(request: RegisterRequest): Promise<RegisterResponse> {
      return unitOfWork.run(async () => {
        const { username, email, password, confirmPassword, locale, timeZone } = request;

        if (password !== confirmPassword) {
          throw new ConfirmPasswordMismatchError();
        }

        const validPassword = createPassword(password);
        const hashedPassword = await passwordHasher.hash(validPassword);

        const createNewUserRequest: CreateNewUserRequest = {
          username,
          email,
          locale,
          timeZone,
        }

        const createNewUserResponse = await userUseCase.createNewUser(createNewUserRequest);
        const userCredentialInput = {
          userId: createNewUserResponse.userId,
          passwordHash: hashedPassword

        }

        const newUserCredential = createUserCredential(userCredentialInput);
        const createdUserCredential = await authenticationRepository.createCredential(newUserCredential);

        return {
          userId: createdUserCredential.userId,
          token: "",
        };
      });
    },
  };
}
