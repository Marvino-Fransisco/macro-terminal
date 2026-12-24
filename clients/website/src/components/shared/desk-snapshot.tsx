type DeskSnapshotProps = {
  items: { label: string; value: string | number; detail?: string }[];
};

export function DeskSnapshot({ items }: DeskSnapshotProps) {
  return (
    <dl className="grid grid-cols-2 gap-px border bg-border sm:grid-cols-4">
      {items.map(({ label, value, detail }) => (
        <div
          key={label}
          className="flex min-w-0 flex-col gap-1 bg-base p-3 font-mono first:bg-success first:text-success"
        >
          <dt className="text-[10px] tracking-widest uppercase">{label}</dt>
          <dd className="text-lg font-semibold tabular-nums sm:text-xl">{value}</dd>
          {detail && <dd className="text-xs text-muted">{detail}</dd>}
        </div>
      ))}
    </dl>
  );
}
