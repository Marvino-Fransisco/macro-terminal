export const SCORES = [
  {
    name: "Fed: hawkish or dovish",
    href: "/macro/fed",
    reads: "Whether the data argues for higher or lower interest rates.",
    use: "Higher rates make loans dearer and future profits worth less, so a hawkish Fed is a headwind for stocks. A dovish Fed is a tailwind.",
  },
  {
    name: "Stock weather",
    href: "/stocks",
    reads: "Whether growth, inflation, credit and liquidity help or hurt stocks right now.",
    use: "Use it to decide how much risk to take, not what to buy. In a headwind, smaller positions and more patience.",
  },
  {
    name: "Stock valuation",
    href: "/stocks/valuation",
    reads: "Whether shares are cheap or dear against profits, the economy and bond yields.",
    use: "It matters over years, not weeks. Expensive markets fall harder when bad news comes.",
  },
  {
    name: "Market mood",
    href: "/stocks/mood",
    reads: "Whether investors are scared or relaxed.",
    use: "Extreme fear is often a better time to buy than extreme greed, but never on this alone.",
  },
];

export const NUMBERS = [
  {
    name: "GDP growth",
    code: "GDP_REAL:qoq_ann",
    means: "How fast the whole economy grows after inflation. About 2% is normal for the US.",
    stocks: "Strong growth lifts company sales and profits. A surprise fall hurts cyclical stocks first.",
  },
  {
    name: "CPI inflation",
    code: "CPI_HEADLINE:yoy",
    means: "How much prices rose in a year. The Fed aims for about 2%.",
    stocks: "Higher than expected usually hurts stocks, because it keeps interest rates high.",
  },
  {
    name: "Core PCE inflation",
    code: "PCE_PRICE_CORE:yoy",
    means: "The inflation measure the Fed watches most. It leaves out food and energy.",
    stocks: "This drives Fed decisions more than CPI. Falling toward 2% opens the door to rate cuts.",
  },
  {
    name: "Nonfarm payrolls (NFP)",
    code: "NONFARM_PAYROLLS:diff_1",
    means: "Jobs added in a month. Around 100 to 200 thousand is healthy.",
    stocks: "Very weak is bad for growth. Very strong can also hurt, because it delays rate cuts.",
  },
  {
    name: "Unemployment rate",
    code: "UNEMPLOYMENT_RATE",
    means: "The share of people who want a job and have none.",
    stocks: "A fast rise has come before most recessions. See the Sahm rule for the warning level.",
  },
  {
    name: "Wage growth",
    code: "AVG_HOURLY_EARNINGS:yoy",
    means: "How fast hourly pay rises. Minus inflation it gives real wage growth.",
    stocks: "Good for consumer spending, but fast wage growth keeps inflation and rates up.",
  },
  {
    name: "Industrial production",
    code: "INDUSTRIAL_PRODUCTION:yoy",
    means: "Output of factories, mines and utilities.",
    stocks: "Turns early in a slowdown. Matters most for industrial, material and energy companies.",
  },
  {
    name: "Retail sales",
    code: "RETAIL_SALES:mom",
    means: "What shops sold in a month. Consumers are about two thirds of the economy.",
    stocks: "A direct read on demand for retailers and consumer brands.",
  },
  {
    name: "Fed funds rate",
    code: "POLICY_RATE",
    means: "The interest rate the Fed sets. Every other rate builds on it.",
    stocks: "Cuts help, rises hurt. What moves prices is the change against what was expected.",
  },
  {
    name: "10-year Treasury yield",
    code: "YIELD_10Y",
    means: "What the US government pays to borrow for ten years.",
    stocks: "The yardstick for all valuations. A fast rise hits growth stocks the hardest.",
  },
  {
    name: "Yield curve, 10y - 2y",
    code: "SPREAD_10Y_2Y",
    means: "Long rates minus short rates. Below zero is called an inverted curve.",
    stocks: "An inverted curve has come before most recessions, often a year or more ahead.",
  },
  {
    name: "High-yield credit spread",
    code: "CREDIT_SPREAD_HY",
    means: "The extra interest risky companies pay over the government.",
    stocks: "Rising spreads mean lenders are worried. Stocks usually fall with them.",
  },
  {
    name: "VIX volatility",
    code: "EQUITY_VOLATILITY",
    means: "How big a swing options traders expect in the S&P 500.",
    stocks: "Below 15 is calm, above 30 is fear. Spikes often mark the worst of a sell-off.",
  },
  {
    name: "Net liquidity",
    code: "NET_LIQUIDITY",
    means: "Fed balance sheet minus the cash parked at the Treasury and at the Fed.",
    stocks: "More money in the system has tended to lift risky assets, and less to weigh on them.",
  },
];

export const MISTAKES = [
  "Trading the headline instead of the surprise. Prices move on the gap to what was expected, and the expected part is already in the price.",
  "Reading one number alone. One month can be noise, so look at the 3-month trend and at what other numbers say.",
  "Fighting the Fed. When rates rise fast, most stocks struggle whatever the company news.",
  "Using valuation to time the market. Cheap can get cheaper and expensive can stay expensive for years.",
  "Sizing every trade the same. Take less risk when the stock weather is a headwind.",
  "Skipping the journal. Without notes you remember the wins and forget why the losses happened.",
];
