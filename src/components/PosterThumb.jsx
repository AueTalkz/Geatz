import { useState } from 'react';
import { resolveVideoSource } from '../utils/videoUtils';

export function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.8-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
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

  return (
    <div className="poster-thumb" style={{ backgroundColor: bg, color: fg }}>
      {showImage ? (
        <>
          <img
            src={thumbSrc}
            alt={video.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
          />
          <div className="poster-thumb-scrim" aria-hidden="true" />
        </>
      ) : (
        <>
          <div className="poster-thumb-stripe" style={{ color: accent }} />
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
