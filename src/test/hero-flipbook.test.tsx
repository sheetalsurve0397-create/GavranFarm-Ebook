import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HeroFlipBook } from "@/components/HeroFlipBook";
import { CHAPTERS, VACCINES } from "@/content/ebook";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    children,
    to,
    ...props
  }: {
    children: React.ReactNode;
    to: string;
    [key: string]: unknown;
  }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
}));

describe("HeroFlipBook interactive cover + swipe + page-turn control", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("auto-plays from cover every 3.5s in a continuous loop and toggles between pause and resume", () => {
    const onUnlockOrBuy = vi.fn();
    render(
      <HeroFlipBook coverSrc="/mock-cover.png" unlocked={false} onUnlockOrBuy={onUnlockOrBuy} />,
    );

    const promptBtn = screen.getByRole("button", {
      name: "📖 पुस्तक उघडण्यासाठी कव्हरवर क्लिक करा (Tap cover to open)",
    });
    expect(promptBtn).toBeInTheDocument();
    expect(promptBtn).toHaveClass("flipbook-prompt-pulse");
    expect(screen.getByText("पान 1/4")).toBeInTheDocument();
    expect(screen.getByText("⏸ ऑटो थांबवा")).toBeInTheDocument();

    // Auto-flips every 3.5s (3500ms): Page 1 -> Page 2
    act(() => {
      vi.advanceTimersByTime(3500);
    });
    expect(screen.getByText("पान 2/4")).toBeInTheDocument();
    expect(screen.getByText("या पुस्तकात काय आहे?")).toBeInTheDocument();

    // Page 2 -> Page 3 after 3.5s
    act(() => {
      vi.advanceTimersByTime(3500);
    });
    expect(screen.getByText("पान 3/4")).toBeInTheDocument();
    expect(screen.getByText("गावरान कुक्कुटपालन परिचय व फायदे")).toBeInTheDocument();

    // Page 3 -> Page 4 after 3.5s
    act(() => {
      vi.advanceTimersByTime(3500);
    });
    expect(screen.getByText("पान 4/4")).toBeInTheDocument();

    // Loops continuously back to Page 1 after 3.5s
    act(() => {
      vi.advanceTimersByTime(3500);
    });
    expect(screen.getByText("पान 1/4")).toBeInTheDocument();

    // Manual pause switches button to '▶ ऑटो सुरू करा' and stops auto-flipping
    fireEvent.click(screen.getByText("⏸ ऑटो थांबवा"));
    expect(screen.getByText("▶ ऑटो सुरू करा")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(7000);
    });
    expect(screen.getByText("पान 1/4")).toBeInTheDocument();
  });

  it("opens cover on left swipe, navigates inside with left/right swipes, and triggers CTA", () => {
    const onUnlockOrBuy = vi.fn();
    render(
      <HeroFlipBook coverSrc="/mock-cover.png" unlocked={false} onUnlockOrBuy={onUnlockOrBuy} />,
    );

    const bookRegion = screen.getByRole("region", { name: /ई-बुक झलक/ });

    // Swipe left on cover -> opens Table of Contents (Page 2)
    fireEvent.touchStart(bookRegion, { touches: [{ clientX: 260, clientY: 200 }] });
    fireEvent.touchEnd(bookRegion, { changedTouches: [{ clientX: 120, clientY: 205 }] });
    expect(screen.getByText("पान 2/4")).toBeInTheDocument();
    expect(screen.getByText("या पुस्तकात काय आहे?")).toBeInTheDocument();

    // Swipe left inside -> Page 3 (Chapter 1)
    fireEvent.touchStart(bookRegion, { touches: [{ clientX: 260, clientY: 200 }] });
    fireEvent.touchEnd(bookRegion, { changedTouches: [{ clientX: 110, clientY: 204 }] });
    expect(screen.getByText("पान 3/4")).toBeInTheDocument();
    expect(screen.getByText("गावरान कुक्कुटपालन परिचय व फायदे")).toBeInTheDocument();

    // Swipe right inside -> back to Page 2
    fireEvent.touchStart(bookRegion, { touches: [{ clientX: 110, clientY: 200 }] });
    fireEvent.touchEnd(bookRegion, { changedTouches: [{ clientX: 250, clientY: 202 }] });
    expect(screen.getByText("पान 2/4")).toBeInTheDocument();
  });

  it("supports cover click to open and button navigation through all 4 sample pages", () => {
    const onUnlockOrBuy = vi.fn();
    render(
      <HeroFlipBook coverSrc="/mock-cover.png" unlocked={false} onUnlockOrBuy={onUnlockOrBuy} />,
    );

    const prevBtn = screen.getByRole("button", { name: /मागील पान ←/ });
    const nextBtn = screen.getByRole("button", { name: /पुढचे पान →/ });
    expect(prevBtn).toBeDisabled();
    expect(nextBtn).toBeEnabled();

    // Flip to Page 2 by clicking cover region
    fireEvent.click(screen.getByRole("region", { name: /ई-बुक झलक/ }));
    expect(screen.getByText("या पुस्तकात काय आहे?")).toBeInTheDocument();
    expect(screen.getByText("पान 2/4")).toBeInTheDocument();
    expect(screen.getByText(CHAPTERS[0]!.title)).toBeInTheDocument();
    expect(screen.getByText(CHAPTERS[14]!.title)).toBeInTheDocument();
    expect(prevBtn).toBeEnabled();

    // Flip to Page 3 via 'पुढचे पान →'
    fireEvent.click(nextBtn);
    expect(screen.getByText("गावरान कुक्कुटपालन परिचय व फायदे")).toBeInTheDocument();
    expect(screen.getByText("पान 3/4")).toBeInTheDocument();

    // Flip to Page 4 via 'पुढचे पान →'
    fireEvent.click(nextBtn);
    expect(screen.getByText(/नमुना लसीकरण वेळापत्रक/)).toBeInTheDocument();
    expect(screen.getByText(VACCINES[0]![1])).toBeInTheDocument();
    expect(screen.getByText("पान 4/4")).toBeInTheDocument();
    expect(nextBtn).toBeDisabled();

    // Click Page 4 CTA button and verify callback
    fireEvent.click(screen.getByRole("button", { name: "संपूर्ण पुस्तक वाचण्यासाठी ₹99 मध्ये अनलॉक करा" }));
    expect(onUnlockOrBuy).toHaveBeenCalledTimes(1);
    expect(screen.getByText("पान 4/4")).toBeInTheDocument();

    // Navigate back using 'मागील पान ←'
    fireEvent.click(prevBtn);
    expect(screen.getByText("पान 3/4")).toBeInTheDocument();
  });

  it("opens the E-book reader on cover click or prompt click when onOpenReader is provided", () => {
    const onUnlockOrBuy = vi.fn();
    const onOpenReader = vi.fn();
    render(
      <HeroFlipBook
        coverSrc="/mock-cover.png"
        unlocked={false}
        onUnlockOrBuy={onUnlockOrBuy}
        onOpenReader={onOpenReader}
      />,
    );

    // Clicking the 3D green cover triggers onOpenReader
    fireEvent.click(screen.getByRole("region", { name: /ई-बुक झलक/ }));
    expect(onOpenReader).toHaveBeenCalledTimes(1);

    // Clicking the pulsing prompt below triggers onOpenReader
    fireEvent.click(
      screen.getByRole("button", {
        name: "📖 पुस्तक उघडण्यासाठी कव्हरवर क्लिक करा (Tap cover to open)",
      }),
    );
    expect(onOpenReader).toHaveBeenCalledTimes(2);
  });

  it("renders 3D paper thickness, gold shimmer, ground shadow, interactive tilt, and 3D page-flip crease shadow", () => {
    const { container } = render(
      <HeroFlipBook coverSrc="/mock-cover.png" unlocked={false} onUnlockOrBuy={vi.fn()} />,
    );

    expect(container.querySelector(".flipbook-paper-stack")).toBeInTheDocument();
    expect(container.querySelector(".flipbook-gold-shimmer")).toBeInTheDocument();
    expect(container.querySelector(".flipbook-ground-shadow")).toBeInTheDocument();

    const bookRegion = screen.getByRole("region", { name: /ई-बुक झलक/ });
    vi.spyOn(bookRegion, "getBoundingClientRect").mockReturnValue({
      x: 0,
      y: 0,
      top: 0,
      left: 0,
      right: 200,
      bottom: 300,
      width: 200,
      height: 300,
      toJSON: () => ({}),
    });

    fireEvent.pointerMove(bookRegion, { pointerType: "mouse", clientX: 180, clientY: 30 });
    expect(bookRegion).toHaveClass("flipbook-tilting");

    fireEvent.pointerLeave(bookRegion);
    expect(bookRegion).not.toHaveClass("flipbook-tilting");

    fireEvent.click(screen.getByRole("button", { name: /पुढचे पान →/ }));
    expect(container.querySelector(".flipbook-leaf-next")).toBeInTheDocument();
    expect(container.querySelector(".flipbook-crease-shadow")).toBeInTheDocument();
  });
});
