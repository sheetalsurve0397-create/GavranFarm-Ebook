import { useEffect, useRef, useState } from "react";
import type { ChapterPhoto } from "../content/chapter-photos";
import { useOnlineStatus } from "../hooks/use-pwa-offline";

type ChapterMediaProps = {
  media: ChapterPhoto;
  variant: "chapter" | "thumb";
  lazy?: boolean | undefined;
};

export function ChapterMedia({ media, variant, lazy = false }: ChapterMediaProps) {
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isOnline = useOnlineStatus();

  const activeVideoSrc =
    variant === "thumb" ? (media.videoThumbSrc ?? media.videoSrc) : media.videoSrc;
  const shouldShowVideo = isOnline && Boolean(activeVideoSrc) && !videoFailed;
  const width = variant === "thumb" ? 160 : 1280;
  const height = variant === "thumb" ? 90 : 720;

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !shouldShowVideo) return;
    el.defaultMuted = true;
    el.muted = true;
    if (typeof el.play === "function") {
      try {
        void Promise.resolve(el.play()).catch(() => undefined);
      } catch {
        // Ignore playback errors when autoplay or media playback is unavailable
      }
    }
  }, [activeVideoSrc, shouldShowVideo]);

  if (shouldShowVideo && activeVideoSrc) {
    return (
      <>
        <video
          ref={videoRef}
          src={activeVideoSrc}
          poster={media.src}
          autoPlay
          loop
          playsInline
          preload={lazy ? "metadata" : "auto"}
          aria-label={media.alt}
          onPlay={(e) => {
            e.currentTarget.muted = true;
          }}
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
        draggable={false}
        className="chapter-photo-img"
      />
    </span>
  );
}
