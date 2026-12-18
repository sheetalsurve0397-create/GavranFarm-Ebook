import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { EbookFlipReader } from "@/components/EbookFlipReader";
import { CHAPTERS } from "@/content/ebook";

describe("EbookFlipReader inside 3D flipbook reader", () => {
  beforeEach(() => {
    window.history.replaceState({}, "", "/ebook-print");
  });

  it("renders clean cover card without outer page-flip edges and opens Chapter 1 only when clicking the 3D book image", () => {
    const { container } = render(
      <EbookFlipReader
        coverSrc="/mock-cover.png"
        logoSrc="/mock-logo.jpg"
        supportEmail="support@gavranfarm.in"
        unlocked={false}
        license={null}
        onOpenUnlock={vi.fn()}
      />,
    );

    expect(container.querySelector(".reader-paper-edges-left")).not.toBeInTheDocument();
    expect(container.querySelector(".reader-paper-edges-right")).not.toBeInTheDocument();
    expect(container.querySelector(".reader-spine-crease-cover")).not.toBeInTheDocument();

    expect(screen.getByText("📖 उघडण्यासाठी पुस्तकावर क्लिक करा")).toBeInTheDocument();

    // Clicking non-book-image text on the green cover card should keep the reader on Cover
    fireEvent.click(screen.getByText("ई-बुक किंमत: फक्त ₹99"));
    expect(screen.getByText("मुखपृष्ठ (Cover)")).toBeInTheDocument();

    // Clicking the centered 3D green book image opens Chapter 1 with smooth flip animation
    fireEvent.click(screen.getByRole("button", { name: "उघडण्यासाठी पुस्तकावर क्लिक करा" }));

    expect(container.querySelector(".reader-leaf-next")).toBeInTheDocument();
    expect(container.querySelector(".reader-fold-shadow")).toBeInTheDocument();
    expect(screen.getByText(CHAPTERS[0]!.title)).toBeInTheDocument();
    expect(screen.getByText("धडा 1 / 15")).toBeInTheDocument();
  });

  it("opens Chapter 1 via 'पुढचे पान →' or swipe and flips chapters forward/back smoothly", () => {
    const { container } = render(
      <EbookFlipReader
        coverSrc="/mock-cover.png"
        logoSrc="/mock-logo.jpg"
        supportEmail="support@gavranfarm.in"
        unlocked={true}
        license={{
          name: "रमेश पाटील",
          mobile: "9876543210",
          paymentId: "PRO799",
          planType: "yearly_pro",
          unlockedAt: "2026-12-18T00:00:00.000Z",
        }}
        onOpenUnlock={vi.fn()}
      />,
    );

    const stage = container.querySelector(".reader-flip-stage")!;

    // Clicking 'पुढचे पान →' on cover opens Chapter 1
    fireEvent.click(screen.getAllByRole("button", { name: /पुढचे पान →/ })[0]!);
    expect(screen.getByText(CHAPTERS[0]!.title)).toBeInTheDocument();
    expect(container.querySelector(".reader-leaf-next")).toBeInTheDocument();

    // Next page button -> Chapter 2
    fireEvent.click(screen.getAllByRole("button", { name: /पुढचे पान →/ })[0]!);
    expect(screen.getByText(CHAPTERS[1]!.title)).toBeInTheDocument();
    expect(screen.getByText("धडा 2 / 15")).toBeInTheDocument();

    // Swipe right -> back to Chapter 1 with reverse 3D flip
    fireEvent.touchStart(stage, { touches: [{ clientX: 120, clientY: 220 }] });
    fireEvent.touchEnd(stage, { changedTouches: [{ clientX: 280, clientY: 224 }] });
    expect(screen.getByText(CHAPTERS[0]!.title)).toBeInTheDocument();
    expect(container.querySelector(".reader-leaf-prev")).toBeInTheDocument();
    expect(container.querySelector(".reader-fold-shadow")).toBeInTheDocument();

    // Previous page button -> back to Cover
    fireEvent.click(screen.getAllByRole("button", { name: /मागील पान ←/ })[0]!);
    expect(screen.getByText("📖 उघडण्यासाठी पुस्तकावर क्लिक करा")).toBeInTheDocument();
  });

  it("renders a visible viewport-fixed centered GavRan Farm watermark logo overlay across chapter pages", () => {
    render(
      <EbookFlipReader
        coverSrc="/mock-cover.png"
        logoSrc="/assets/IMG-20261121-WA0000(3)-Buk1WGUK.jpg"
        supportEmail="support@gavranfarm.in"
        unlocked={true}
        license={{
          name: "रमेश पाटील",
          mobile: "9876543210",
          paymentId: "pay_AbCdEf123456",
          planType: "ebook",
          unlockedAt: "2026-12-18T00:00:00.000Z",
        }}
        onOpenUnlock={vi.fn()}
      />,
    );

    const chapterSelect = screen.getByLabelText("धडा 1 ते 15 निवडा");

    // Check Chapters 1, 2, 15 and FAQ / Conclusion
    for (const pageNum of [1, 2, 15, CHAPTERS.length + 1, CHAPTERS.length + 2]) {
      fireEvent.change(chapterSelect, { target: { value: String(pageNum) } });
      const overlays = screen.getAllByTestId(`page-${pageNum}-watermark-logo`);
      const overlay = overlays[0]!;
      expect(overlay).toHaveClass(
        "fixed",
        "inset-0",
        "flex",
        "items-center",
        "justify-center",
        "pointer-events-none",
        "select-none",
        "z-20",
      );
      const img = overlay.querySelector("img")!;
      expect(img).toHaveAttribute("src", "/assets/IMG-20261121-WA0000(3)-Buk1WGUK.jpg");
      expect(img).toHaveClass("opacity-[0.14]", "mix-blend-multiply", "w-[260px]", "sm:w-[310px]");
    }
  });
});
