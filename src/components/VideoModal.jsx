import { useEffect } from 'react';
import { resolveVideoSource } from '../utils/videoUtils';
import { getCategoryPillClass } from '../data/work';

const VideoModal = ({ video, items = [], onClose, onSelect }) => {
  const currentIndex = video ? items.findIndex((item) => item.id === video.id) : -1;
  const hasNav = items.length > 1 && currentIndex !== -1;

  const goPrev = () => {
    if (!hasNav) return;
    const prevIndex = (currentIndex - 1 + items.length) % items.length;
    onSelect(items[prevIndex]);
  };

  const goNext = () => {
    if (!hasNav) return;
    const nextIndex = (currentIndex + 1) % items.length;
    onSelect(items[nextIndex]);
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
            <span className={`pill ${getCategoryPillClass(video.category)}`}>
              {video.category} · #{video.index}
            </span>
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

        <div className="modal-stage">
          {source.type === 'direct' ? (
            <video src={source.embedUrl} controls playsInline autoPlay />
          ) : source.type === 'empty' ? (
            <div className="modal-empty-stage">
              <span className="pill pill-gold">No video link yet</span>
              <p className="display" style={{ fontSize: 'clamp(1.6rem, 4vw, 2.5rem)' }}>
                Ready for your cut.
              </p>
              <p style={{ maxWidth: '46ch', opacity: 0.92 }}>
                Open <code>src/data/work.js</code> and paste a Google Drive file ID or unlisted
                YouTube URL for <strong>{video.title}</strong> to play it right here.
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

        {video.note && <p style={{ fontSize: '1.05rem', color: 'var(--ink-soft)' }}>{video.note}</p>}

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
                <p className="modal-details-label">Client</p>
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
                <button type="button" className="btn btn-white" onClick={goPrev}>
                  ← Prev
                </button>
                <button type="button" className="btn btn-white" onClick={goNext}>
                  Next →
                </button>
              </>
            )}
          </div>

          {source.openUrl && (
            <a
              href={source.openUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-blue"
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
