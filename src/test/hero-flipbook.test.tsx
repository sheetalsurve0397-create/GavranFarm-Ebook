import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HeroFlipBook } from "@/components/HeroFlipBook";
import { CHAPTERS, VACCINES } from "@/content/ebook";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to, ...props }: { children: React.ReactNode; to: string; [key: string]: unknown }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
}));

describe("HeroFlipBook auto-flip + manual click control", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("auto-opens cover after 1.5s, advances every 2.8s, and pauses permanently when clicked manually", () => {
    const onUnlockOrBuy = vi.fn();
    render(<HeroFlipBook coverSrc="/mock-cover.png" unlocked={false} onUnlockOrBuy={onUnlockOrBuy} />);

    expect(screen.getByText("अधिक पाहा / पान उलटा 👆")).toBeInTheDocument();
    expect(screen.getByText("पान १ / ४")).toBeInTheDocument();

    // Auto-opens after 1.5s (1500ms) -> Page 2
    act(() => {
      vi.advanceTimersByTime(1500);
    });
    expect(screen.getByText("पान २ / ४")).toBeInTheDocument();
    expect(screen.getByText("या पुस्तकात काय आहे?")).toBeInTheDocument();

    // Auto-advances after 2.8s (2800ms) -> Page 3
    act(() => {
      vi.advanceTimersByTime(2800);
    });
    expect(screen.getByText("पान ३ / ४")).toBeInTheDocument();
    expect(screen.getByText("गावरान कुक्कुटपालन परिचय व फायदे")).toBeInTheDocument();

    // User clicks 'पुढचे पान →' manually -> Page 4 & pauses auto-flip
    fireEvent.click(screen.getByRole("button", { name: /पुढचे पान →/ }));
    expect(screen.getByText("पान ४ / ४")).toBeInTheDocument();
    expect(screen.getByText("▶ ऑटो सुरू करा")).toBeInTheDocument();

    // Advancing timers by 10s should NOT auto-flip because manual click paused it
    act(() => {
      vi.advanceTimersByTime(10000);
    });
    expect(screen.getByText("पान ४ / ४")).toBeInTheDocument();
  });

  it("supports manual flipping through all 4 sample pages and triggers unlock CTA on page 4", () => {
    const onUnlockOrBuy = vi.fn();
    render(<HeroFlipBook coverSrc="/mock-cover.png" unlocked={false} onUnlockOrBuy={onUnlockOrBuy} />);

    const prevBtn = screen.getByRole("button", { name: /मागील पान ←/ });
    const nextBtn = screen.getByRole("button", { name: /पुढचे पान →/ });
    expect(prevBtn).toBeDisabled();
    expect(nextBtn).toBeEnabled();

    // Flip to Page 2 by clicking cover region
    fireEvent.click(screen.getByRole("region", { name: /ई-बुक झलक/ }));
    expect(screen.getByText("या पुस्तकात काय आहे?")).toBeInTheDocument();
    expect(screen.getByText("पान २ / ४")).toBeInTheDocument();
    expect(screen.getByText(CHAPTERS[0]!.title)).toBeInTheDocument();
    expect(screen.getByText(CHAPTERS[14]!.title)).toBeInTheDocument();
    expect(prevBtn).toBeEnabled();

    // Flip to Page 3 via 'पुढचे पान →'
    fireEvent.click(nextBtn);
    expect(screen.getByText("गावरान कुक्कुटपालन परिचय व फायदे")).toBeInTheDocument();
    expect(screen.getByText("पान ३ / ४")).toBeInTheDocument();

    // Flip to Page 4 via 'पुढचे पान →'
    fireEvent.click(nextBtn);
    expect(screen.getByText(/नमुना लसीकरण वेळापत्रक/)).toBeInTheDocument();
    expect(screen.getByText(VACCINES[0]![1])).toBeInTheDocument();
    expect(screen.getByText("पान ४ / ४")).toBeInTheDocument();
    expect(nextBtn).toBeDisabled();

    // Click Page 4 CTA button and verify callback
    fireEvent.click(screen.getByRole("button", { name: "संपूर्ण पुस्तक वाचण्यासाठी ₹99 मध्ये अनलॉक करा" }));
    expect(onUnlockOrBuy).toHaveBeenCalledTimes(1);
    expect(screen.getByText("पान ४ / ४")).toBeInTheDocument();

    // Navigate back using 'मागील पान ←'
    fireEvent.click(prevBtn);
    expect(screen.getByText("पान ३ / ४")).toBeInTheDocument();
  });
});
