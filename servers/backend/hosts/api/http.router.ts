import { Elysia } from "elysia";
import type { MacroUseCase } from "@/modules/macro/application/common/contracts/outbound/macro";
import { httpErrorPlugin } from "@/platform/http/http-error.plugin";
import { createMacroController } from "@/modules/macro/api/http/controllers/macro.controller";

export interface HttpRouterDependencies {
  prefix: string;
  macro: MacroUseCase;
}

export function createHttpRouter({ prefix, macro }: HttpRouterDependencies) {
  return new Elysia({ prefix }).use(httpErrorPlugin).use(createMacroController(macro));
}
