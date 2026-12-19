import { identitySchema } from "../configurations/identity.schema";

export const authProviderEnum = identitySchema.enum("auth_provider", ["google"]);
