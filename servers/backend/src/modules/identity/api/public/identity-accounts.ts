import type { RegisterRequest } from "../../application/common/dtos/request/register.request";
import type { RegisterResponse } from "../../application/common/dtos/response/register.response";

export interface IdentityAccounts {
  registerAsync(request: RegisterRequest, signal?: AbortSignal): Promise<RegisterResponse>;
}
