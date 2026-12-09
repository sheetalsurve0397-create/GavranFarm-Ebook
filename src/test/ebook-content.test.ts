import { describe, expect, it } from "vitest";

import { EXPANSIONS, FAQS } from "@/content/ebook-expansion";

const amount = (value: string) => Number(
  value
    .replace(/[०-९]/g, (digit) => String("०१२३४५६७८९".indexOf(digit)))
    .replaceAll(",", ""),
);

describe("E-book expansion", () => {
  it("contains exactly 20 farmer FAQ answers", () => {
    expect(FAQS).toHaveLength(20);
  });

  it("keeps the 250-bird mixed-income budget arithmetic balanced", () => {
    const table = EXPANSIONS[12]?.find((block) => "customTable" in block)?.customTable;
    expect(table).toBeDefined();

    const rows = new Map(table?.rows.map(([label, , value]) => [label, amount(value ?? "")]));
    const expenses = ["८,७५०", "४०,०००", "१,०५,६००", "१२,५००", "७,५००", "९,०००"]
      .reduce((sum, value) => sum + amount(value), 0);
    const income = ["४४,८५०", "२,८१,२५०", "३१,६८०", "५,०००"]
      .reduce((sum, value) => sum + amount(value), 0);

    expect(rows.get("एकूण खर्च")).toBe(expenses);
    expect(rows.get("एकूण उत्पन्न")).toBe(income);
    expect(rows.get("अंदाजे निव्वळ नफा")).toBe(income - expenses);
  });
});
