import { request } from "./client";
import type { Terminal } from "./types";

export const getTerminal = () => request<Terminal>("");
