import type { Tone } from "../../../domain/shared/enumerations/tone";
import type { IndicatorGroup } from "../../../domain/shared/value-objects/indicator-group";
import { MetricCode } from "./metric-codes";

const GOOD: Tone = "good";
const NEUTRAL: Tone = "neutral";
const BAD: Tone = "bad";

export const INDICATOR_GROUPS: readonly IndicatorGroup[] = [
  {
    name: "Growth",
    indicators: [
      {
        code: MetricCode.gdpRealQoqAnn,
        upIs: GOOD,
        meaning: "The broadest measure of the economy, after inflation. About 2% is normal.",
      },
      {
        code: MetricCode.gdpRealYoy,
        upIs: GOOD,
        meaning: "Smoother than the quarterly number. Good for seeing the trend.",
      },
      {
        code: MetricCode.gdpNowcast,
        upIs: GOOD,
        meaning: "The Atlanta Fed's running estimate before the official number.",
      },
      {
        code: MetricCode.industrialProductionYoy,
        upIs: GOOD,
        meaning: "Output of factories, mines and utilities. Turns early in a slowdown.",
      },
      {
        code: MetricCode.capacityUtilization,
        upIs: GOOD,
        meaning: "Above about 80%, firms tend to raise prices and invest.",
      },
      {
        code: MetricCode.durableGoodsYoy,
        upIs: GOOD,
        meaning: "Orders for long-lasting goods. Shows business confidence.",
      },
      {
        code: MetricCode.activityIndexChicago,
        upIs: GOOD,
        meaning:
          "Combines 85 data series. Zero is trend growth; below -0.7 has often meant recession.",
      },
      {
        code: MetricCode.mfgSurveyPhilly,
        upIs: GOOD,
        meaning: "Factory survey for the Philadelphia area. Above zero means expansion.",
      },
      {
        code: MetricCode.mfgSurveyEmpire,
        upIs: GOOD,
        meaning: "Factory survey for New York State. Above zero means expansion.",
      },
      {
        code: MetricCode.recessionProbability,
        upIs: BAD,
        meaning: "A model's odds that the economy is in recession now.",
      },
    ],
  },
  {
    name: "Consumers",
    indicators: [
      {
        code: MetricCode.retailSalesMom,
        upIs: GOOD,
        meaning: "Store and online spending, not adjusted for inflation.",
      },
      {
        code: MetricCode.retailSalesYoy,
        upIs: GOOD,
        meaning: "Compare it with CPI: below inflation means people buy less.",
      },
      {
        code: MetricCode.consumptionRealYoy,
        upIs: GOOD,
        meaning: "About two thirds of the US economy.",
      },
      {
        code: MetricCode.incomeRealYoy,
        upIs: GOOD,
        meaning: "The money households have to spend, after inflation.",
      },
      {
        code: MetricCode.savingRate,
        upIs: NEUTRAL,
        meaning: "A low rate means spending depends on jobs holding up.",
      },
      {
        code: MetricCode.consumerSentiment,
        upIs: GOOD,
        meaning: "University of Michigan survey. Its long-run average is near 85.",
      },
      {
        code: MetricCode.consumerCreditYoy,
        upIs: NEUTRAL,
        meaning: "How fast household borrowing grows.",
      },
      {
        code: MetricCode.cardDelinquency,
        upIs: BAD,
        meaning: "Share of card loans that are late. Rises when households are stretched.",
      },
    ],
  },
  {
    name: "Inflation",
    indicators: [
      {
        code: MetricCode.cpiHeadlineYoy,
        upIs: BAD,
        meaning: "Consumer prices, all items. The number in the headlines.",
      },
      {
        code: MetricCode.cpiHeadlineMom,
        upIs: BAD,
        meaning: "About 0.17% a month adds up to 2% a year.",
      },
      {
        code: MetricCode.cpiCoreYoy,
        upIs: BAD,
        meaning: "CPI without food and energy, so it shows the trend.",
      },
      {
        code: MetricCode.cpiCoreAnn3m,
        upIs: BAD,
        meaning: "The latest three months as a yearly rate. Turns before the yearly number.",
      },
      {
        code: MetricCode.pcePriceYoy,
        upIs: BAD,
        meaning: "The measure the Fed's 2% target is based on.",
      },
      { code: MetricCode.pcePriceCoreYoy, upIs: BAD, meaning: "The Fed's favorite trend measure." },
      {
        code: MetricCode.cpiShelterYoy,
        upIs: BAD,
        meaning: "Rents and housing costs. The largest part of CPI.",
      },
      {
        code: MetricCode.cpiEnergyYoy,
        upIs: BAD,
        meaning: "Fuel and power. Moves quickly with oil.",
      },
      {
        code: MetricCode.cpiMedian,
        upIs: BAD,
        meaning: "The middle price change, so outliers do not count.",
      },
      {
        code: MetricCode.cpiStickyCore,
        upIs: BAD,
        meaning: "Prices that rarely change. Slow to fall once high.",
      },
      {
        code: MetricCode.ppiYoy,
        upIs: BAD,
        meaning: "What businesses get for their goods. Can lead consumer prices.",
      },
      {
        code: MetricCode.inflationExpectations1y,
        upIs: BAD,
        meaning: "The Fed worries when people stop believing in low inflation.",
      },
      {
        code: MetricCode.breakeven10y,
        upIs: BAD,
        meaning: "The inflation rate bond markets price in for 10 years.",
      },
      { code: MetricCode.breakeven5y5y, upIs: BAD, meaning: "Long-run trust in the Fed's target." },
    ],
  },
  {
    name: "Jobs and wages",
    indicators: [
      {
        code: MetricCode.payrollsChange,
        upIs: GOOD,
        meaning: "Jobs added in the month. The biggest monthly market mover with CPI.",
      },
      {
        code: MetricCode.payrollsChange3mAvg,
        upIs: GOOD,
        meaning: "Smooths out the noise in a single jobs report.",
      },
      {
        code: MetricCode.unemploymentRate,
        upIs: BAD,
        meaning: "The Fed sees about 4.2% as normal in the long run.",
      },
      {
        code: MetricCode.unemploymentRateU6,
        upIs: BAD,
        meaning: "Adds people who want more hours or stopped looking.",
      },
      {
        code: MetricCode.hourlyEarningsYoy,
        upIs: NEUTRAL,
        meaning: "Average hourly pay. About 3.5% fits with 2% inflation.",
      },
      {
        code: MetricCode.realWageGrowth,
        upIs: GOOD,
        meaning: "Wage growth minus CPI. Above zero, pay buys more than a year ago.",
      },
      {
        code: MetricCode.employmentCostYoy,
        upIs: NEUTRAL,
        meaning: "Pay and benefits. The Fed trusts it more than hourly pay.",
      },
      { code: MetricCode.joblessClaims, upIs: BAD, meaning: "Weekly, so it shows layoffs first." },
      {
        code: MetricCode.joblessClaimsContinuing,
        upIs: BAD,
        meaning: "People still on benefits. High means new jobs are hard to find.",
      },
      { code: MetricCode.jobOpenings, upIs: GOOD, meaning: "Demand for workers." },
      {
        code: MetricCode.quitsRate,
        upIs: GOOD,
        meaning: "People quit when they are sure of finding better work.",
      },
      {
        code: MetricCode.laborParticipation,
        upIs: GOOD,
        meaning: "Share of adults working or looking for work.",
      },
      {
        code: MetricCode.productivityYoy,
        upIs: GOOD,
        meaning: "Output per hour. Lets wages grow without inflation.",
      },
      {
        code: MetricCode.sahmRule,
        upIs: BAD,
        meaning: "At 0.5 or more, a recession has usually started.",
      },
    ],
  },
  {
    name: "Rates and yields",
    indicators: [
      {
        code: MetricCode.policyRateTargetUpper,
        upIs: NEUTRAL,
        meaning: "The rate the Fed sets at its meetings.",
      },
      {
        code: MetricCode.realPolicyRate,
        upIs: NEUTRAL,
        meaning: "The Fed's rate minus inflation. Higher means tighter money.",
      },
      {
        code: MetricCode.yield2y,
        upIs: NEUTRAL,
        meaning: "Follows what markets expect the Fed to do.",
      },
      {
        code: MetricCode.yield10y,
        upIs: NEUTRAL,
        meaning: "The base for mortgages and stock valuations.",
      },
      {
        code: MetricCode.yield30y,
        upIs: NEUTRAL,
        meaning: "Moves with long-run inflation and government debt worries.",
      },
      {
        code: MetricCode.yieldReal10y,
        upIs: BAD,
        meaning: "The yield after expected inflation. Rising is hard on growth stocks and gold.",
      },
      {
        code: MetricCode.spread10y2y,
        upIs: NEUTRAL,
        meaning: "Below zero has often come before recessions.",
      },
      {
        code: MetricCode.spread10y3m,
        upIs: NEUTRAL,
        meaning: "The Fed's preferred recession curve.",
      },
      {
        code: MetricCode.mortgageRate30y,
        upIs: BAD,
        meaning: "What home buyers pay. Drives housing.",
      },
      {
        code: MetricCode.taylorPolicyShortfall,
        upIs: NEUTRAL,
        meaning: "Above zero, a simple rule says rates should be higher.",
      },
    ],
  },
  {
    name: "Money and credit",
    indicators: [
      {
        code: MetricCode.netLiquidity,
        upIs: GOOD,
        meaning:
          "Fed assets minus the Treasury's cash and reverse repo. Stocks have often moved with it.",
      },
      {
        code: MetricCode.centralBankAssets,
        upIs: NEUTRAL,
        meaning: "Growing adds money to markets; shrinking drains it.",
      },
      {
        code: MetricCode.moneySupplyM2Yoy,
        upIs: NEUTRAL,
        meaning: "Cash and deposits. Very fast growth came before the 2021 inflation.",
      },
      {
        code: MetricCode.financialConditions,
        upIs: BAD,
        meaning: "Below zero is easier than average, above zero tighter.",
      },
      { code: MetricCode.financialStress, upIs: BAD, meaning: "Zero is normal stress." },
      {
        code: MetricCode.creditSpreadHy,
        upIs: BAD,
        meaning: "The extra yield on risky company debt. Jumps when investors fear defaults.",
      },
      {
        code: MetricCode.creditSpreadIg,
        upIs: BAD,
        meaning: "The extra yield on safer company debt.",
      },
      {
        code: MetricCode.lendingStandards,
        upIs: BAD,
        meaning: "Net share of banks making loans harder to get.",
      },
    ],
  },
  {
    name: "Housing",
    indicators: [
      { code: MetricCode.housingStarts, upIs: GOOD, meaning: "New homes being built." },
      {
        code: MetricCode.buildingPermits,
        upIs: GOOD,
        meaning: "Comes before starts, so it leads the economy.",
      },
      { code: MetricCode.newHomeSales, upIs: GOOD, meaning: "Reacts quickly to mortgage rates." },
      { code: MetricCode.homePriceYoy, upIs: NEUTRAL, meaning: "Case-Shiller national index." },
    ],
  },
  {
    name: "Trade and government",
    indicators: [
      {
        code: MetricCode.tradeBalance,
        upIs: GOOD,
        meaning: "Exports minus imports in a month. Below zero is a deficit.",
      },
      { code: MetricCode.govDebtToGdp, upIs: BAD, meaning: "Higher debt can push long yields up." },
      { code: MetricCode.govBalanceToGdp, upIs: GOOD, meaning: "Below zero is a deficit." },
      { code: MetricCode.govInterest, upIs: BAD, meaning: "Rises with debt and rates." },
      {
        code: MetricCode.policyUncertainty,
        upIs: BAD,
        meaning: "Counts news stories about policy uncertainty. Its average was set to 100.",
      },
    ],
  },
  {
    name: "Markets and commodities",
    indicators: [
      {
        code: MetricCode.dollarIndexDxy,
        upIs: NEUTRAL,
        meaning: "The dollar against six currencies.",
      },
      {
        code: MetricCode.oilBrent,
        upIs: NEUTRAL,
        meaning: "The global oil price. Feeds into inflation.",
      },
      { code: MetricCode.naturalGas, upIs: NEUTRAL, meaning: "The US benchmark price." },
      {
        code: MetricCode.copper,
        upIs: GOOD,
        meaning: "Used everywhere, so it follows world growth.",
      },
      {
        code: MetricCode.equityVolatility,
        upIs: BAD,
        meaning: "The swing options markets expect in stocks. Above 30 is fear.",
      },
      { code: MetricCode.sp500Index, upIs: GOOD, meaning: "The 500 largest US companies." },
      {
        code: MetricCode.equityVolatility3m,
        upIs: BAD,
        meaning:
          "The swing expected over three months. Below the 1-month VIX means near-term fear.",
      },
      {
        code: MetricCode.equityValueToGdp,
        upIs: NEUTRAL,
        meaning:
          "Value of all non-financial company shares against a year of output. High means expensive.",
      },
      {
        code: MetricCode.profitYield,
        upIs: GOOD,
        meaning: "Yearly after-tax profits of those companies divided by their share value.",
      },
    ],
  },
];

export const INDICATOR_CODES = INDICATOR_GROUPS.flatMap(({ indicators }) =>
  indicators.map(({ code }) => code),
);
