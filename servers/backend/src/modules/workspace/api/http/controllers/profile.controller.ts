import { Elysia, t } from "elysia";
import { hasPermission, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import { ProfilePermissions } from "../../../application/profiles/permissions/profile.permissions";
import type { WorkspaceModule } from "../../public/workspace-module";

const texts = t.Array(t.String());

const saveProfileBody = t.Object({
  watchlist: texts,
  pins: t.Array(t.Object({ kind: t.String(), reference: t.String() })),
  alerts: t.Array(
    t.Object({
      target: t.String(),
      direction: t.String(),
      threshold: t.Number(),
      note: t.Optional(t.Nullable(t.String())),
    }),
  ),
  hiddenSources: texts,
  followedKeywords: texts,
  mutedKeywords: texts,
});

export function createProfileController(workspace: WorkspaceModule, access: AccessPlugin) {
  return new Elysia({ prefix: "/workspace/profile" })
    .use(access)
    .get(
      "",
      async ({ request, getCallerIdAsync }) =>
        apiResponses.of(
          await workspace.getProfileAsync(
            { ownerId: await getCallerIdAsync(request) },
            request.signal,
          ),
        ),
      { access: hasPermission(ProfilePermissions.manage) },
    )
    .put(
      "",
      async ({ body, request, getCallerIdAsync }) =>
        apiResponses.of(
          await workspace.saveProfileAsync(
            { ...body, ownerId: await getCallerIdAsync(request) },
            request.signal,
          ),
        ),
      { access: hasPermission(ProfilePermissions.manage), body: saveProfileBody },
    );
}
