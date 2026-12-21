import { Badge } from "bokman-ui/badge";
import { Card } from "bokman-ui/card";
import { StatValue } from "bokman-ui/stat-value";
import Link from "next/link";
import type { Outlook } from "../api/types";
import { formatReading, metricPath } from "../lib/format";
import { BranchList } from "./branch-list";

type OutlookCardProps = { outlook: Outlook };

export function OutlookCard({ outlook }: OutlookCardProps) {
  return (
    <Card className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <Link href={metricPath(outlook.reading.code)} className="font-semibold hover:underline">
          {outlook.name}
        </Link>
        <Badge>Lean: {outlook.lean}</Badge>
      </div>
      <StatValue>{formatReading(outlook.reading)}</StatValue>
      <BranchList outlook={outlook} />
    </Card>
  );
}
