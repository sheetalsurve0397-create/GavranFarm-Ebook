import { describe, expect, it } from "vitest";

import { EXPANSIONS, FAQS } from "@/content/ebook-expansion";

const amount = (value: string) =>
  Number(
    value.replace(/[०-९]/g, (digit) => String("०१२३४५६७८९".indexOf(digit))).replaceAll(",", ""),
  );

describe("E-book expansion", () => {
  it("contains exactly 20 farmer FAQ answers", () => {
    expect(FAQS).toHaveLength(20);
  });

  it("keeps the 250-bird mixed-income budget arithmetic balanced", () => {
    const table = EXPANSIONS[12]?.find((block) => "customTable" in block)?.customTable;
    expect(table).toBeDefined();

    const rows = new Map(table?.rows.map(([label, , value]) => [label, amount(value ?? "")]));
    const expenses = ["8,750", "40,000", "1,05,600", "12,500", "7,500", "9,000"].reduce(
      (sum, value) => sum + amount(value),
      0,
    );
    const income = ["44,850", "2,81,250", "31,680", "5,000"].reduce(
      (sum, value) => sum + amount(value),
      0,
    );

    expect(rows.get("एकूण खर्च")).toBe(expenses);
    expect(rows.get("एकूण उत्पन्न")).toBe(income);
    expect(rows.get("अंदाजे निव्वळ नफा")).toBe(income - expenses);
  });
});
