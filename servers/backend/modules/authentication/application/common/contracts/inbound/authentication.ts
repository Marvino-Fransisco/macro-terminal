import { RegisterRequest } from "../../dtos/request/register.request";
import { RegisterResponse } from "../../dtos/response/register.response";

export interface AuthenticationUseCase {
  register(request: RegisterRequest): Promise<RegisterResponse>;
}
