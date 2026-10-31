import { Elysia } from "elysia";
import type { MacroUseCase } from "@/modules/macro";
import { httpErrorPlugin } from "./http-error.plugin";
import { createMacroController } from "./macro/macro.controller";

export interface HttpRouterDependencies {
  prefix: string;
  macro: MacroUseCase;
}

export function createHttpRouter({ prefix, macro }: HttpRouterDependencies) {
  return new Elysia({ prefix }).use(httpErrorPlugin).use(createMacroController(macro));
}
