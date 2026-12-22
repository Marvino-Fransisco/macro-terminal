export const SYMBOLS = [
  { symbol: "FX:EURUSD", label: "EUR/USD" },
  { symbol: "FX:GBPUSD", label: "GBP/USD" },
  { symbol: "FX:USDJPY", label: "USD/JPY" },
  { symbol: "FX:AUDUSD", label: "AUD/USD" },
  { symbol: "FX:USDCAD", label: "USD/CAD" },
  { symbol: "FX:USDCHF", label: "USD/CHF" },
  { symbol: "OANDA:XAUUSD", label: "Gold" },
  { symbol: "FOREXCOM:SPXUSD", label: "S&P 500" },
  { symbol: "FOREXCOM:NSXUSD", label: "Nasdaq 100" },
  { symbol: "BITSTAMP:BTCUSD", label: "Bitcoin" },
];

export const toSymbol = (value: string | undefined) =>
  SYMBOLS.find(({ symbol }) => symbol === value)?.symbol ?? "FX:EURUSD";
