import React, { useEffect, useRef, useState } from 'react';
import { assetUrl } from '../data/portfolio';
import { CropInset } from '../data/portfolio';

interface ProjectMediaProps {
  src?: string;
  alt: string;
  frameLabel?: string;
  focalPoint?: string;
  inset?: CropInset;
  videoSrc?: string;
  posterSrc?: string;
  playOnHover?: boolean;
  showFrameBar?: boolean;
  statusText?: string;
  fallbackTitle?: string;
  mediaSlot?: React.ReactNode;
  className?: string;
}

export const ProjectMedia: React.FC<ProjectMediaProps> = ({
  src,
  alt,
  frameLabel,
  focalPoint = 'center center',
  inset,
  videoSrc,
  posterSrc,
  playOnHover = false,
  showFrameBar = true,
  statusText,
  fallbackTitle,
  mediaSlot,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    setImgFailed(false);
    setVideoFailed(false);
  }, [src, videoSrc]);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const top = Math.max(0, Math.min(40, inset?.top ?? 0));
  const right = Math.max(0, Math.min(40, inset?.right ?? 0));
  const bottom = Math.max(0, Math.min(40, inset?.bottom ?? 0));
  const left = Math.max(0, Math.min(40, inset?.left ?? 0));

  const wFrac = Math.max(0.2, 1 - (left + right) / 100);
  const hFrac = Math.max(0.2, 1 - (top + bottom) / 100);
  const hasCrop = top > 0 || right > 0 || bottom > 0 || left > 0;

  const cropStyle: React.CSSProperties = hasCrop
    ? {
        position: 'absolute',
        width: `${(100 / wFrac).toFixed(3)}%`,
        height: `${(100 / hFrac).toFixed(3)}%`,
        left: `${(-left / wFrac).toFixed(3)}%`,
        top: `${(-top / hFrac).toFixed(3)}%`,
        maxWidth: 'none',
        objectFit: 'cover',
        objectPosition: focalPoint,
      }
    : {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: focalPoint,
      };

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (playOnHover && !reducedMotion && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (playOnHover && videoRef.current) {
      videoRef.current.pause();
      try {
        videoRef.current.currentTime = 0;
      } catch {
        // Ignore seek reset errors before metadata load
      }
    }
  };

  const effectivePoster = posterSrc || src;
  const shouldPlayVideo = Boolean(videoSrc && !videoFailed && !reducedMotion);

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] ${className}`}
    >
      {showFrameBar && (
        <div className="flex h-7 items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 font-mono text-[10px]">
          <span className="truncate font-semibold text-[var(--text-muted)]">
            {frameLabel || alt}
          </span>
          {statusText && (
            <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[var(--accent-secondary)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)]" />
              {statusText}
            </span>
          )}
        </div>
      )}

      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-subtle)]">
        {mediaSlot ? (
          mediaSlot
        ) : shouldPlayVideo ? (
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            autoPlay={!playOnHover}
            preload="metadata"
            poster={effectivePoster ? assetUrl(effectivePoster) : undefined}
            onError={() => setVideoFailed(true)}
            style={cropStyle}
            className="transition-transform duration-500 group-hover:scale-[1.03]"
          >
            <source src={assetUrl(videoSrc!)} />
          </video>
        ) : effectivePoster && !imgFailed ? (
          <img
            src={assetUrl(effectivePoster)}
            alt={alt}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            style={cropStyle}
            className={`transition-transform duration-500 ${
              isHovered ? 'scale-[1.02]' : 'scale-100'
            }`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-4 text-center font-mono text-xs text-[var(--text-muted)]">
            {fallbackTitle || alt}
          </div>
        )}
      </div>
    </div>
  );
};
