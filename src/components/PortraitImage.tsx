import React, { useState } from 'react';
import { assetUrl, PROFILE } from '../data/portfolio';

interface PortraitImageProps {
  className?: string;
  objectPositionClass?: string;
  alt?: string;
}

export const PortraitImage: React.FC<PortraitImageProps> = ({
  className = '',
  objectPositionClass = 'object-top',
  alt = 'Bathakari Vishnu portrait',
}) => {
  const [candidateIdx, setCandidateIdx] = useState(0);
  const candidates = PROFILE.portraitCandidates;
  const activeSrc = candidates[candidateIdx];

  if (!activeSrc) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-[var(--bg-subtle)] text-center ${className}`}
      >
        <span className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          BV
        </span>
        <span className="mt-1 font-mono text-[10px] uppercase tracking-widest text-[var(--accent-primary)]">
          CSE · 2027
        </span>
      </div>
    );
  }

  return (
    <img
      src={assetUrl(activeSrc)}
      alt={alt}
      width={960}
      height={1280}
      decoding="async"
      fetchPriority="high"
      onError={() => setCandidateIdx((i) => i + 1)}
      className={`h-full w-full object-cover ${objectPositionClass} ${className}`}
    />
  );
};
