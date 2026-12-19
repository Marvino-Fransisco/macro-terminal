import { fileURLToPath } from "node:url";
import bokman from "bokman/pi";

export default (pi) => bokman(pi, fileURLToPath(new URL("../..", import.meta.url)));
