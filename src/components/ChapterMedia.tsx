import { useState } from "react";
import type { ChapterPhoto } from "../content/chapter-photos";

type ChapterMediaProps = {
  media: ChapterPhoto;
  variant: "chapter" | "thumb";
  lazy?: boolean | undefined;
};

export function ChapterMedia({ media, variant, lazy = false }: ChapterMediaProps) {
  const [videoFailed, setVideoFailed] = useState(false);

  const activeVideoSrc = variant === "thumb" ? media.videoThumbSrc ?? media.videoSrc : media.videoSrc;
  const shouldShowVideo = Boolean(activeVideoSrc) && !videoFailed;
  const width = variant === "thumb" ? 160 : 1280;
  const height = variant === "thumb" ? 90 : 720;

  if (shouldShowVideo && activeVideoSrc) {
    return (
      <>
        <video
          src={activeVideoSrc}
          poster={media.src}
          autoPlay
          loop
          muted
          playsInline
          preload={lazy ? "metadata" : "auto"}
          aria-label={media.alt}
          onError={() => setVideoFailed(true)}
          className="h-full w-full object-cover print:hidden"
        />
        <img
          src={media.src}
          alt={media.alt}
          width={width}
          height={height}
          loading={lazy ? "lazy" : undefined}
          referrerPolicy="no-referrer"
          className="chapter-photo-img hidden print:block"
        />
      </>
    );
  }

  return (
    <span className="ken-burns-motion block">
      <img
        src={media.src}
        alt={media.alt}
        width={width}
        height={height}
        loading={lazy ? "lazy" : undefined}
        referrerPolicy="no-referrer"
        className="chapter-photo-img"
      />
    </span>
  );
}
