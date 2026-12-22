import { Card } from "bokman-ui/card";
import { Stat } from "bokman-ui/stat";
import { StatDescription } from "bokman-ui/stat-description";
import { StatLabel } from "bokman-ui/stat-label";
import { StatValue } from "bokman-ui/stat-value";
import { getPolicyStance } from "../api/get-policy-stance";
import { GaugeCard } from "../components/gauge-card";
import { formatReading, formatValue } from "../lib/format";

const YEAR_LENGTH = 4;

export async function FedView() {
  const { gauge, rate, nextMeeting, projections } = await getPolicyStance();

  return (
    <div className="flex flex-col gap-6 py-8">
      <div>
        <h1>Is the Fed hawkish or dovish?</h1>
        <p className="text-muted-foreground">
          Hawkish means the Fed leans toward higher rates to fight inflation. Dovish means it leans toward lower rates
          to help growth.
        </p>
      </div>
      <GaugeCard
        label="What the Fed reading is based on"
        gauge={gauge}
        up={{ label: "Hawkish", tone: "bad" }}
        down={{ label: "Dovish", tone: "good" }}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <Card>
          <Stat>
            <StatLabel>Fed rate, middle of the range</StatLabel>
            <StatValue>{formatReading({ ...rate, decimals: 3 })}</StatValue>
            <StatDescription>{rate.latest?.periodDate}</StatDescription>
          </Stat>
        </Card>
        <Card>
          <Stat>
            <StatLabel>Next Fed decision</StatLabel>
            <StatValue>{nextMeeting ?? "Unknown"}</StatValue>
            <StatDescription>The last day of the meeting</StatDescription>
          </Stat>
        </Card>
      </div>
      {projections.length > 0 && (
        <section className="flex flex-col gap-3">
          <div>
            <h2>Where Fed officials see the rate</h2>
            <p className="text-muted-foreground">The middle forecast at the end of each year, from the dot plot.</p>
          </div>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {projections.map(({ periodDate, value }) => (
              <li key={periodDate}>
                <Card>
                  <Stat>
                    <StatLabel>{periodDate.slice(0, YEAR_LENGTH)}</StatLabel>
                    <StatValue>{formatValue(value, { unit: "%", decimals: 1 })}</StatValue>
                  </Stat>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      )}
      <p className="text-xs text-muted-foreground">
        This reads the data the Fed watches, not its speeches, so it can differ from the tone of a press conference.
        Rules of thumb for learning, not financial advice.
      </p>
    </div>
  );
}
