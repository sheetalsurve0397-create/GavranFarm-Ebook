# E-book expansion plan

## What will change
- Append practical Marathi sections to Chapters 6–15 without changing existing chapter text, tips, summaries, colours, or page styling.
- Add the requested tables: vaccination records, droppings reference, monthly calendar, egg-production percentages, 250-bird mixed-income budget, plus structured herbal recipes and other practical lists.
- Add a labelled East–West shed/free-range SVG diagram to Chapter 3, including equipment, two grazing zones, shade trees, and a dust-bath corner.
- Insert a 20-question farmer FAQ immediately before the conclusion, using the latest instruction.
- Keep website/email-only e-book branding and the existing print button, watermark, footer, and page numbering.

## Technical approach
- Extend the existing e-book block model to support reusable structured tables and the Chapter 3 diagram.
- Store new Marathi copy and financial figures in `src/content/ebook-additions.ts`; render them through `src/routes/ebook-print.tsx`.
- Add only small print-layout rules needed to keep wide tables and the diagram readable.
- Verify chapter anchors, FAQ placement, table calculations, mobile rendering, and exported A4 PDF page count with Playwright.