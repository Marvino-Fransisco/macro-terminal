import { afterAll, beforeAll, expect, test } from "bun:test";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { composeIdentityModule } from "@/modules/identity/infrastructure/identity.registration";
import { userCredentialsTable } from "@/modules/identity/infrastructure/postgresql/user-credentials/configurations/user-credential.schema";
import { usersTable } from "@/modules/identity/infrastructure/postgresql/users/configurations/user.schema";
import {
  createDrizzleUnitOfWork,
  getConnection,
} from "@/platform/persistence/drizzle-unit-of-work";
import type { Database } from "@/platform/persistence/supabase/supabase.connection";

const url = process.env.TEST_DATABASE_URL;
const integration = test.skipIf(!url);

const request = {
  username: "marvin",
  email: "Marvin@Example.com",
  password: "secret-123",
  confirmPassword: "secret-123",
  locale: "en-US",
  timeZone: "Asia/Jakarta",
};

let client: ReturnType<typeof postgres>;
let db: Database;

beforeAll(() => {
  if (url) {
    client = postgres(url, { prepare: false });
    db = drizzle({ client });
  }
});

afterAll(async () => {
  await client?.end();
});

async function rolledBack(work: () => Promise<void>) {
  const rollback = new Error("test rollback");

  await createDrizzleUnitOfWork(db)
    .runAsync(async () => {
      await work();

      throw rollback;
    })
    .catch((error: unknown) => {
      if (error !== rollback) {
        throw error;
      }
    });
}

integration("register stores the user with a hashed password", async () => {
  await rolledBack(async () => {
    const accounts = composeIdentityModule(db, { now: () => new Date("2026-01-01") });
    const { userId } = await accounts.registerAsync(request);

    const [user] = await getConnection(db)
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, userId));

    const [credential] = await getConnection(db)
      .select()
      .from(userCredentialsTable)
      .where(eq(userCredentialsTable.userId, userId));

    expect(user!.email).toBe("marvin@example.com");
    expect(credential!.passwordHash).toStartWith("$argon2");
  });
});

integration("register rejects a taken email in any casing and mismatched passwords", async () => {
  await rolledBack(async () => {
    const accounts = composeIdentityModule(db, { now: () => new Date("2026-01-01") });

    await accounts.registerAsync(request);

    await expect(
      accounts.registerAsync({ ...request, username: "other", email: "MARVIN@example.com" }),
    ).rejects.toThrow("Identity.User.EmailTaken");

    await expect(
      accounts.registerAsync({ ...request, confirmPassword: "different-1" }),
    ).rejects.toThrow("Identity.UserCredential.PasswordMismatch");
  });
});
