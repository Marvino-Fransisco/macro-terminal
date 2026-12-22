import { expect, test } from "bun:test";
import { Elysia } from "elysia";
import { createProfileController } from "@/modules/workspace/api/http/controllers/profile.controller";
import { createTradesController } from "@/modules/workspace/api/http/controllers/trades.controller";
import { createAccessPlugin } from "@/platform/http/access";
import { LOCAL_CALLER_ID } from "@/platform/http/constants/loopback";
import { createDenyAllAccessChecker } from "@/platform/http/deny-all-access-checker";
import { httpErrorPlugin } from "@/platform/http/http-error.plugin";
import { createLocalAccessChecker } from "@/platform/http/local-access-checker";
import { otherModules } from "../../../macro/integration/other-modules";

function createApp(checker = createLocalAccessChecker(), owners: string[] = []) {
  const access = createAccessPlugin(checker);

  const workspace = {
    ...otherModules.workspace,
    getProfileAsync: async ({ ownerId }: { ownerId: string }) => {
      owners.push(ownerId);

      return otherModules.workspace.getProfileAsync();
    },
  };

  return new Elysia()
    .use(httpErrorPlugin)
    .use(createProfileController(workspace, access))
    .use(createTradesController(workspace, access));
}

test("the profile is read for the caller", async () => {
  const owners: string[] = [];

  const response = await createApp(undefined, owners).handle(
    new Request("http://localhost/workspace/profile"),
  );

  expect(response.status).toBe(200);
  expect(owners).toEqual([LOCAL_CALLER_ID]);
});

test("nothing is served without a signed-in caller", async () => {
  const app = createApp(createDenyAllAccessChecker());

  expect((await app.handle(new Request("http://localhost/workspace/profile"))).status).toBe(401);
  expect((await app.handle(new Request("http://localhost/workspace/trades"))).status).toBe(401);
});

test("a trade body with a missing field is refused", async () => {
  const response = await createApp().handle(
    new Request("http://localhost/workspace/trades", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ symbol: "AAPL" }),
    }),
  );

  expect(response.status).toBe(400);
});
