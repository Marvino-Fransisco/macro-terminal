import { UserUseCase } from "../contracts/inbound/user";
import { UserRepository } from "../../../domain/users/user-repository";
import { CreateNewUserRequest } from "../dtos/request/create-new-user.request";
import { CreateNewUserResponse } from "../dtos/response/create-new-user.response";
import { createUser } from "../../../domain/users/user.entity";
import { DEFAULT_CURRENCY } from "@/shared-kernel/domain/constants/currency";
import { EmailAlreadyTakenError } from "../../../domain/shared/errors/email-already-taken.error";
import { UsernameAlreadyTakenError } from "../../../domain/shared/errors/username-already-taken.error";

export function createUserUseCase(
  userRepository: UserRepository,
): UserUseCase {
  return {
    async createNewUser(request: CreateNewUserRequest): Promise<CreateNewUserResponse> {
      const { username, email, locale, timeZone } = request;

      const existingUserEmail = await userRepository.findByEmail(email);
      if (existingUserEmail) {
        throw new EmailAlreadyTakenError();
      }

      const existingUserUsername = await userRepository.findByUsername(username);
      if (existingUserUsername) {
        throw new UsernameAlreadyTakenError();
      }

      const newUser = createUser({
        username,
        email,
        displayName: username,
        locale,
        timeZone,
        defaultCurrency: DEFAULT_CURRENCY,
      });

      const createdUser = await userRepository.create(newUser);

      return {
        userId: createdUser.id,
      };
    }
  }
}
