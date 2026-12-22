import { Badge } from "bokman-ui/badge";
import { EmptyState } from "bokman-ui/empty-state";
import { Table } from "bokman-ui/table";
import { TableBody } from "bokman-ui/table-body";
import { TableCell } from "bokman-ui/table-cell";
import { TableHead } from "bokman-ui/table-head";
import { TableRow } from "bokman-ui/table-row";
import Link from "next/link";
import { formatValue } from "@/modules/macro";
import { removeAlert } from "../api/actions";
import { getProfile } from "../api/get-profile";
import { getReadings } from "../api/get-readings";
import { ActionButton } from "../components/action-button";
import { ActionError } from "../components/action-error";
import { AlertForm } from "../components/alert-form";
import { readAlerts } from "../lib/alerts";

const BACK = "/alerts";

type AlertsViewProps = { error?: string | undefined };

export async function AlertsView({ error }: AlertsViewProps) {
  const [profile, readings] = await Promise.all([getProfile(), getReadings()]);
  const alerts = readAlerts(profile.alerts, readings);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1>Alerts</h1>
        <p className="text-muted-foreground">
          Pick a number and a level. The alert shows as triggered here and on your Today page once the number crosses
          it.
        </p>
      </div>
      <ActionError error={error} />
      <AlertForm readings={readings} back={BACK} />
      {alerts.length > 0 ? (
        <Table aria-label="Your alerts">
          <thead>
            <TableRow>
              <TableHead>Number</TableHead>
              <TableHead>Alert when</TableHead>
              <TableHead>Now</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Note</TableHead>
              <TableHead aria-label="Remove" />
            </TableRow>
          </thead>
          <TableBody>
            {alerts.map(({ alert, index, reading, isTriggered, rule }) => (
              <TableRow key={`${alert.target}-${index}`}>
                <TableCell className="font-medium">
                  {reading ? (
                    <Link href={reading.href} className="underline-offset-4 hover:underline">
                      {reading.name}
                    </Link>
                  ) : (
                    alert.target
                  )}
                </TableCell>
                <TableCell className="whitespace-nowrap tabular-nums">{rule}</TableCell>
                <TableCell className="whitespace-nowrap tabular-nums">
                  {reading && reading.value !== null ? formatValue(reading.value, reading) : "No data"}
                </TableCell>
                <TableCell>
                  {isTriggered ? <Badge variant="warning">Triggered</Badge> : <Badge>Waiting</Badge>}
                </TableCell>
                <TableCell>{alert.note}</TableCell>
                <TableCell>
                  <ActionButton
                    action={removeAlert}
                    fields={{ index: String(index), back: BACK }}
                    label="Remove"
                    variant="ghost"
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <EmptyState title="No alerts yet" description="Add one above, such as CPI inflation at or above 4%." />
      )}
      <p className="text-xs text-muted-foreground">
        Alerts are checked when you open a page. They are not sent by email or phone.
      </p>
    </div>
  );
}
