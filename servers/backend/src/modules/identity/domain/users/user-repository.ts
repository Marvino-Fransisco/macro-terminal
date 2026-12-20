import type { User } from "./user.entity";
import type { Email } from "./value-objects/email";
import type { Username } from "./value-objects/username";

export interface UserRepository {
  getByUsernameAsync(username: Username, signal?: AbortSignal): Promise<User | undefined>;
  getByEmailAsync(email: Email, signal?: AbortSignal): Promise<User | undefined>;
  addAsync(user: User, signal?: AbortSignal): Promise<void>;
}
