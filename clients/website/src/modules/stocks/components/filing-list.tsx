import type { Filing } from "../api/types";

type FilingListProps = { filings: Filing[] };

export function FilingList({ filings }: FilingListProps) {
  return (
    <section className="flex flex-col gap-3">
      <h2>Latest filings</h2>
      <ul className="flex flex-col gap-1 text-sm">
        {filings.map(({ form, filedOn, isResults, url }) => (
          <li key={url}>
            <a href={url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              {filedOn}: {form}
              {isResults && ", results announcement"}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
