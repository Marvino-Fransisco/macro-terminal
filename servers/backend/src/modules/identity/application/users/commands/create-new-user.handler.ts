import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import { DEFAULT_CURRENCY } from "@/shared-kernel/domain/constants/currency";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { createCurrency } from "@/shared-kernel/domain/value-objects/currency";
import { createLocale } from "@/shared-kernel/domain/value-objects/locale";
import { createTimeZone } from "@/shared-kernel/domain/value-objects/time-zone";
import { UserError } from "../../../domain/users/errors/user.error";
import type { UserRepository } from "../../../domain/users/user-repository";
import { createUser } from "../../../domain/users/user.entity";
import { createDisplayName } from "../../../domain/users/value-objects/display-name";
import { createEmail } from "../../../domain/users/value-objects/email";
import { createUsername } from "../../../domain/users/value-objects/username";
import type { CreateNewUserRequest } from "../../common/dtos/request/create-new-user.request";
import type { CreateNewUserResponse } from "../../common/dtos/response/create-new-user.response";

export function createCreateNewUserHandler(users: UserRepository, clock: Clock) {
  return {
    async handleAsync(
      request: CreateNewUserRequest,
      signal?: AbortSignal,
    ): Promise<CreateNewUserResponse> {
      const input = {
        username: createUsername(request.username),
        email: createEmail(request.email),
        displayName: createDisplayName(request.username),
        locale: createLocale(request.locale),
        timeZone: createTimeZone(request.timeZone),
        defaultCurrency: createCurrency(DEFAULT_CURRENCY),
      };

      if (await users.getByEmailAsync(input.email, signal)) {
        throw new ErrorException(UserError.emailTaken);
      }

      if (await users.getByUsernameAsync(input.username, signal)) {
        throw new ErrorException(UserError.usernameTaken);
      }

      const user = createUser(crypto.randomUUID(), input, clock.now());

      await users.addAsync(user, signal);

      return { userId: user.id };
    },
  };
}
