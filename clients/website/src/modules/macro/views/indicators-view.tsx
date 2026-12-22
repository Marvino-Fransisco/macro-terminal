import { getIndicators } from "../api/get-indicators";
import { IndicatorTable } from "../components/indicator-table";

const sectionId = (name: string) => name.toLowerCase().replaceAll(" ", "-");

export async function IndicatorsView() {
  const groups = await getIndicators();
  const indicators = groups.flatMap((group) => group.indicators);
  const missing = indicators.filter(({ latest }) => latest === null).length;

  return (
    <div className="flex flex-col gap-10 py-8">
      <div className="flex flex-col gap-3">
        <h1>All indicators</h1>
        <p className="text-muted-foreground">
          {indicators.length} numbers that describe the US economy. Green means the change is good news for the economy,
          red means bad news.
        </p>
        <nav aria-label="Indicator groups" className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {groups.map(({ name }) => (
            <a key={name} href={`#${sectionId(name)}`} className="underline-offset-4 hover:underline">
              {name}
            </a>
          ))}
        </nav>
        {missing > 0 && (
          <p className="text-sm">
            {missing} of them have no data yet. Most come from FRED, which needs a free API key.
          </p>
        )}
      </div>
      {groups.map((group) => (
        <section key={group.name} id={sectionId(group.name)} className="flex scroll-mt-20 flex-col gap-3">
          <h2>{group.name}</h2>
          <IndicatorTable group={group} />
        </section>
      ))}
    </div>
  );
}
