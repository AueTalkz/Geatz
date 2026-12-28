import { useEffect, useState } from 'react';
import { resolveVideoSource } from '../utils/videoUtils';
import { getCategoryPillClass } from '../data/work';

const VideoModal = ({ video, items = [], onClose, onSelect }) => {
  const [frameMode, setFrameMode] = useState('auto');
  const currentIndex = video ? items.findIndex((item) => item.id === video.id) : -1;
  const hasNav = items.length > 1 && currentIndex !== -1;

  const isShort = video?.aspectRatio === '9:16'
    || Boolean(video?.source && /youtube\.com\/shorts\//i.test(video.source));
  const isVertical = frameMode === '9:16' || (frameMode === 'auto' && isShort);

  const goPrev = () => {
    if (!hasNav) return;
    setFrameMode('auto');
    onSelect(items[(currentIndex - 1 + items.length) % items.length]);
  };

  const goNext = () => {
    if (!hasNav) return;
    setFrameMode('auto');
    onSelect(items[(currentIndex + 1) % items.length]);
  };

  useEffect(() => {
    if (!video) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') goPrev();
      if (event.key === 'ArrowRight') goNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  if (!video) return null;

  const source = resolveVideoSource(video.source);
  const hasDetails = Boolean(video.role || video.client || video.result);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
              <span className={`chip ${getCategoryPillClass(video.category)}`}>
                {video.category}
              </span>
              <span className="chip chip-glass">
                {video.aspectRatio === '9:16' ? '9:16 Reel' : '16:9 Wide'} · #{video.index}
              </span>
            </div>
            <h2 id="video-modal-title" className="modal-title display">
              {video.title}
            </h2>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close video player"
          >
            ✕
          </button>
        </div>

        <div className={`modal-stage ${isVertical ? 'is-vertical' : ''}`}>
          {source.type === 'direct' ? (
            <video src={source.embedUrl} controls playsInline autoPlay />
          ) : source.type === 'empty' ? (
            <div className="modal-empty-stage">
              <span className="chip chip-gold">No video link yet</span>
              <p className="display" style={{ fontSize: 'clamp(1.6rem, 4vw, 2.5rem)' }}>
                Ready for your cut.
              </p>
              <p style={{ maxWidth: '46ch', color: 'var(--muted)' }}>
                Paste a Google Drive file ID or YouTube URL in <code>src/data/work.js</code>.
              </p>
            </div>
          ) : (
            <iframe
              key={source.embedUrl}
              src={source.embedUrl}
              title={video.title}
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              allowFullScreen
            />
          )}
        </div>

        {video.note && <p style={{ fontSize: '1rem', color: 'var(--muted)' }}>{video.note}</p>}

        {hasDetails && (
          <div className="modal-details-grid">
            {video.role && (
              <div>
                <p className="modal-details-label">Role</p>
                <p>{video.role}</p>
              </div>
            )}
            {video.client && (
              <div>
                <p className="modal-details-label">Channel / Client</p>
                <p>{video.client}</p>
              </div>
            )}
            {video.result && (
              <div>
                <p className="modal-details-label">Result</p>
                <p>{video.result}</p>
              </div>
            )}
          </div>
        )}

        <div className="modal-meta-bar">
          <div className="modal-nav-group">
            {hasNav && (
              <>
                <button type="button" className="btn btn-glass" onClick={goPrev}>
                  ← Prev
                </button>
                <button type="button" className="btn btn-glass" onClick={goNext}>
                  Next →
                </button>
              </>
            )}

            <button
              type="button"
              className="btn btn-glass"
              onClick={() => setFrameMode(isVertical ? '16:9' : '9:16')}
            >
              {isVertical ? 'Switch 16:9' : 'Switch 9:16'}
            </button>
          </div>

          {source.openUrl && (
            <a
              href={source.openUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              Open source ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoModal;
