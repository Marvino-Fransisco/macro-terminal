import type { AntithesisResponse } from "./antithesis.response";
import type { ReadingResponse } from "./reading.response";
import type { ThesisBranchResponse } from "./thesis-branch.response";

export type ThesisResponse = ThesisBranchResponse & {
  title: string;
  claim: string;
  drivers: ReadingResponse[];
  antitheses: AntithesisResponse[];
  watch: string;
  analog: string;
};
