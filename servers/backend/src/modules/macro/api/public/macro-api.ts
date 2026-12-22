import type { MacroCatalog } from "./macro-catalog";
import type { MacroCurrencies } from "./macro-currencies";
import type { MacroData } from "./macro-data";
import type { MacroJobs } from "./macro-jobs";
import type { MacroMarkets } from "./macro-markets";
import type { MacroStocks } from "./macro-stocks";
import type { MacroTerminal } from "./macro-terminal";

export interface MacroApi
  extends
    MacroData,
    MacroTerminal,
    MacroStocks,
    MacroMarkets,
    MacroCurrencies,
    MacroJobs,
    MacroCatalog {}
