import { Card } from "bokman-ui/card";
import { Stat } from "bokman-ui/stat";
import { StatDescription } from "bokman-ui/stat-description";
import { StatLabel } from "bokman-ui/stat-label";
import { StatValue } from "bokman-ui/stat-value";
import { againstAverage, formatChange, formatPrice } from "@/modules/prices";
import type { Company } from "../api/types";
import { formatMoney, formatMultiple, formatShare } from "../lib/format";

type CompanyValuationProps = { company: Company };

export function CompanyValuation({ company: { price, valuation } }: CompanyValuationProps) {
  const year = valuation.yearEnd ? `fiscal year to ${valuation.yearEnd}` : "the last fiscal year";

  const stats = [
    {
      label: "Last close",
      value: formatPrice(price.price),
      description: `${formatChange(price.changePercent)} on ${price.day ?? "the last day"}`,
    },
    {
      label: "Against 200-day average",
      value: formatChange(againstAverage(price.price, price.longAverage)),
      description: "Above it is an uptrend by the common rule of thumb",
    },
    {
      label: "Company value",
      value: formatMoney(valuation.marketValue),
      description: "Price times the average share count of the year",
    },
    {
      label: "Price to earnings",
      value: formatMultiple(valuation.priceToEarnings),
      description: `Price over earnings per share, ${year}`,
    },
    {
      label: "Price to sales",
      value: formatMultiple(valuation.priceToSales),
      description: `Company value over revenue, ${year}`,
    },
    {
      label: "Free cash flow yield",
      value: formatShare(valuation.cashFlowYield),
      description: "Free cash flow as a share of the company value",
    },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {stats.map(({ label, value, description }) => (
        <Card key={label}>
          <Stat>
            <StatLabel>{label}</StatLabel>
            <StatValue>{value}</StatValue>
            <StatDescription>{description}</StatDescription>
          </Stat>
        </Card>
      ))}
    </div>
  );
}
