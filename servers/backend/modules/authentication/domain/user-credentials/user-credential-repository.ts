import { UserCredential } from "./user-credential.entity";

export interface UserCredentialRepository {
  createCredential(newUserCredential: UserCredential): Promise<UserCredential>;
}
