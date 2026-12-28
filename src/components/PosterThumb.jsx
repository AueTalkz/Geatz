import { useState } from 'react';
import { resolveVideoSource } from '../utils/videoUtils';

export function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.8-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
    </svg>
  );
}

function CategoryArt({ category, accent }) {
  if (category === 'Brands & tech') {
    return (
      <svg
        viewBox="0 0 400 225"
        fill="none"
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.24, pointerEvents: 'none' }}
      >
        <rect x="240" y="24" width="120" height="177" rx="18" stroke={accent} strokeWidth="3" />
        <rect x="255" y="46" width="90" height="130" rx="8" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="300" cy="189" r="5" fill={accent} />
        <path d="M20 180 L190 45 M20 205 L220 45" stroke={accent} strokeWidth="2" strokeDasharray="6 6" />
      </svg>
    );
  }

  if (category === 'Pop culture') {
    return (
      <svg
        viewBox="0 0 400 225"
        fill="none"
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.22, pointerEvents: 'none' }}
      >
        <polygon points="315,20 330,75 385,75 340,108 358,162 315,130 272,162 290,108 245,75 300,75" stroke={accent} strokeWidth="3" />
        <circle cx="315" cy="95" r="78" stroke="currentColor" strokeWidth="1.5" strokeDasharray="8 8" />
        <path d="M0 190 L400 35" stroke={accent} strokeWidth="2" />
      </svg>
    );
  }

  // Creator: timeline tracks + audio waveform bars
  return (
    <svg
      viewBox="0 0 400 225"
      fill="none"
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.24, pointerEvents: 'none' }}
    >
      <rect x="220" y="34" width="150" height="22" rx="6" stroke={accent} strokeWidth="2.5" />
      <rect x="180" y="68" width="190" height="22" rx="6" stroke="currentColor" strokeWidth="2" />
      <rect x="250" y="102" width="120" height="22" rx="6" stroke={accent} strokeWidth="2.5" />
      <line x1="290" y1="18" x2="290" y2="205" stroke={accent} strokeWidth="2.5" />
      <path
        d="M24 185 V165 M40 185 V148 M56 185 V172 M72 185 V140 M88 185 V162 M104 185 V152 M120 185 V175"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const PosterThumb = ({ video, showTitle = true, showPlay = true }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const resolved = resolveVideoSource(video.source);
  const thumbSrc = video.thumbnail || resolved.thumbnailUrl;
  const showImage = Boolean(thumbSrc) && !imgFailed;

  const { bg, fg, accent } = video.theme || {
    bg: '#2433d6',
    fg: '#ffffff',
    accent: '#ffb000',
  };

  const isVertical = video.aspectRatio === '9:16';

  return (
    <div className="poster-thumb" style={{ backgroundColor: bg, color: fg }}>
      {showImage ? (
        <>
          <img
            src={thumbSrc}
            alt={video.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            style={{ objectPosition: isVertical ? 'center 22%' : 'center center' }}
            onError={() => setImgFailed(true)}
          />
          <div className="poster-thumb-scrim" aria-hidden="true" />
        </>
      ) : (
        <>
          <div className="poster-thumb-stripe" style={{ color: accent }} />
          <CategoryArt category={video.category} accent={accent} />
          <div className="poster-thumb-bg-num" style={{ color: accent }} aria-hidden="true">
            {video.index}
          </div>
          <div className="poster-thumb-art">
            <span
              className="chip"
              style={{ background: accent, color: '#17123f', width: 'fit-content' }}
            >
              {video.category}
            </span>
            {showTitle && (
              <span
                className="display"
                style={{ fontSize: 'clamp(1.1rem, 2vw, 1.6rem)', maxWidth: '15ch' }}
              >
                {video.title}
              </span>
            )}
          </div>
        </>
      )}

      {showPlay && (
        <span className="play-orb" aria-hidden="true">
          <PlayIcon />
        </span>
      )}
    </div>
  );
};

export default PosterThumb;
