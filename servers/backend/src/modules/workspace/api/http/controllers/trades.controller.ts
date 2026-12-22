import { Elysia, t } from "elysia";
import { hasPermission, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import { TradePermissions } from "../../../application/trades/permissions/trade.permissions";
import type { WorkspaceModule } from "../../public/workspace-module";

const label = t.Nullable(t.String());
const score = t.Nullable(t.Number());

const openTradeBody = t.Object({
  symbol: t.String(),
  side: t.String(),
  quantity: t.Number(),
  entryPrice: t.Number(),
  enteredOn: t.String(),
  note: t.Optional(t.Nullable(t.String())),
  conditions: t.Optional(
    t.Nullable(
      t.Object({
        policyLabel: label,
        policyScore: score,
        weatherLabel: label,
        weatherScore: score,
        regime: label,
      }),
    ),
  ),
});

const closeTradeBody = t.Object({ exitPrice: t.Number(), exitedOn: t.String() });
const idParams = t.Object({ id: t.String({ format: "uuid" }) });

export function createTradesController(workspace: WorkspaceModule, access: AccessPlugin) {
  const manage = hasPermission(TradePermissions.manage);

  return new Elysia({ prefix: "/workspace/trades" })
    .use(access)
    .get(
      "",
      async ({ request, getCallerIdAsync }) =>
        apiResponses.of(
          await workspace.listTradesAsync(
            { ownerId: await getCallerIdAsync(request) },
            request.signal,
          ),
        ),
      { access: manage },
    )
    .post(
      "",
      async ({ body, request, getCallerIdAsync }) =>
        apiResponses.of(
          await workspace.openTradeAsync(
            { ...body, ownerId: await getCallerIdAsync(request) },
            request.signal,
          ),
        ),
      { access: manage, body: openTradeBody },
    )
    .post(
      "/:id/close",
      async ({ params, body, request, getCallerIdAsync }) => {
        await workspace.closeTradeAsync(
          { ...body, id: params.id, ownerId: await getCallerIdAsync(request) },
          request.signal,
        );

        return apiResponses.empty();
      },
      { access: manage, params: idParams, body: closeTradeBody },
    )
    .delete(
      "/:id",
      async ({ params, request, getCallerIdAsync }) => {
        await workspace.deleteTradeAsync(
          { id: params.id, ownerId: await getCallerIdAsync(request) },
          request.signal,
        );

        return apiResponses.empty();
      },
      { access: manage, params: idParams },
    );
}
