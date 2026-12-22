import { expect, test } from "bun:test";
import { summarizeGroup } from "@/modules/positioning/domain/shared/value-objects/trader-group";

test("the index places the latest week between the lowest and highest", () => {
  const group = summarizeGroup([
    { date: "2026-12-09", net: 50 },
    { date: "2026-12-16", net: 25 },
    { date: "2026-12-02", net: -50 },
  ]);

  expect(group).toEqual({ net: 25, change: -25, index: 75 });
});

test("one week has no change and no index", () => {
  expect(summarizeGroup([{ date: "2026-12-16", net: 25 }])).toEqual({
    net: 25,
    change: null,
    index: null,
  });

  expect(summarizeGroup([])).toBeUndefined();
});
