import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ChapterMedia } from "@/components/ChapterMedia";
import { CHAPTER_PHOTOS } from "@/content/chapter-photos";

describe("ChapterMedia auto-playing muted loop videos with photo backups", () => {
  it("renders autoPlay, loop, muted, playsInline video with poster image backup and no controls for video chapters", () => {
    const ch1 = CHAPTER_PHOTOS[0]!;
    const { container } = render(<ChapterMedia media={ch1} variant="chapter" />);

    const video = container.querySelector("video");
    expect(video).not.toBeNull();
    expect(video).toHaveAttribute("src", ch1.videoSrc);
    expect(video).toHaveAttribute("poster", ch1.src);
    expect(video).toHaveAttribute("autoplay");
    expect(video).toHaveAttribute("loop");
    expect(video).toHaveAttribute("playsinline");
    expect(video).not.toHaveAttribute("controls");
    expect((video as HTMLVideoElement).muted).toBe(true);
  });

  it("falls back to animated chapter photo if the video stream errors on slow or blocked networks", () => {
    const ch5 = CHAPTER_PHOTOS[4]!;
    const { container } = render(<ChapterMedia media={ch5} variant="chapter" />);

    const video = container.querySelector("video")!;
    fireEvent.error(video);

    expect(container.querySelector("video")).toBeNull();
    const img = screen.getByAltText(ch5.alt);
    expect(img).toHaveAttribute("src", ch5.src);
  });

  it("uses unique direct video URLs across key chapters without repeats", () => {
    const videoUrls = Object.values(CHAPTER_PHOTOS)
      .map((entry) => entry.videoSrc)
      .filter((url): url is string => Boolean(url));

    expect(videoUrls.length).toBeGreaterThanOrEqual(8);
    expect(new Set(videoUrls).size).toBe(videoUrls.length);
  });
});
