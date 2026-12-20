import type { UserCredential } from "./user-credential.entity";

export interface UserCredentialRepository {
  addAsync(credential: UserCredential, signal?: AbortSignal): Promise<void>;
}
