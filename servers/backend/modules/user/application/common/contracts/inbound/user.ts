import { CreateNewUserRequest } from "../../dtos/request/create-new-user.request";
import { CreateNewUserResponse } from "../../dtos/response/create-new-user.response";

export interface UserUseCase {
  createNewUser(request: CreateNewUserRequest): Promise<CreateNewUserResponse>;
}
