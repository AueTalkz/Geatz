import PosterThumb from './PosterThumb';
import { getCategoryPillClass } from '../data/work';
import { resolveVideoSource } from '../utils/videoUtils';

const VideoCard = ({ video, onSelect }) => {
  const isLive = resolveVideoSource(video.source).type !== 'empty';

  return (
    <button
      type="button"
      className="video-card"
      onClick={() => onSelect(video)}
      aria-label={`Open ${video.title}`}
    >
      <div className="video-card-media">
        <PosterThumb video={video} showTitle={false} showPlay={true} />
      </div>

      <div className="video-card-body">
        <div className="video-card-top">
          <span className={`pill ${getCategoryPillClass(video.category)}`}>
            {video.category}
          </span>
          <span
            style={{
              fontWeight: 800,
              fontSize: '0.82rem',
              letterSpacing: '0.08em',
              color: 'var(--ink-soft)',
            }}
          >
            REEL #{video.index}
          </span>
        </div>

        <h3 className="video-card-title">{video.title}</h3>

        {video.note && <p className="video-card-note">{video.note}</p>}

        <div className="video-card-foot">
          <span className={`video-card-status ${isLive ? 'is-live' : ''}`}>
            {isLive ? 'Play video' : 'Add video link'}
          </span>
          <span aria-hidden="true">↗</span>
        </div>
      </div>
    </button>
  );
};

export default VideoCard;
