import { Card } from "bokman-ui/card";
import { Stat } from "bokman-ui/stat";
import { StatDescription } from "bokman-ui/stat-description";
import { StatLabel } from "bokman-ui/stat-label";
import { StatValue } from "bokman-ui/stat-value";
import type { Company } from "../api/types";

type CompanyFactsProps = { company: Company };

export function CompanyFacts({ company }: CompanyFactsProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <Card>
        <Stat>
          <StatLabel>Last results</StatLabel>
          <StatValue>{company.earnings.lastReported ?? "Unknown"}</StatValue>
          <StatDescription>The day the company reported its numbers</StatDescription>
        </Stat>
      </Card>
      <Card>
        <Stat>
          <StatLabel>Next results, expected around</StatLabel>
          <StatValue>{company.earnings.estimatedNext ?? "Unknown"}</StatValue>
          <StatDescription>A guess from last year&apos;s date, not a confirmed day</StatDescription>
        </Stat>
      </Card>
      <Card>
        <Stat>
          <StatLabel>Insider reports in a year</StatLabel>
          <StatValue>{company.insiderReports}</StatValue>
          <StatDescription>Each one reports a trade or award of shares</StatDescription>
        </Stat>
      </Card>
    </div>
  );
}
