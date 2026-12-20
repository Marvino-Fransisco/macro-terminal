import type { ThesisBranchResponse } from "./thesis-branch.response";

export type AntithesisResponse = ThesisBranchResponse & { trigger: string; outcome: string };
