import PosterThumb from './PosterThumb';
import { getCategoryPillClass } from '../data/work';

const VideoCard = ({ video, onSelect }) => (
  <button
    type="button"
    className="video-card"
    onClick={() => onSelect(video)}
    aria-label={`Watch ${video.title}`}
  >
    <div className="video-card-media">
      <PosterThumb video={video} showTitle={false} showPlay={true} />
    </div>

    <div className="video-card-body">
      <div className="video-card-top">
        <span className={`chip ${getCategoryPillClass(video.category)}`}>
          {video.category}
        </span>
        <span className="mono" style={{ opacity: 0.65, fontSize: '0.7rem' }}>
          #{video.index}
        </span>
      </div>

      <h3 className="video-card-title">{video.title}</h3>

      {video.note && <p className="video-card-note">{video.note}</p>}

      <div className="video-card-foot">
        <span>Watch cut</span>
        <span aria-hidden="true">↗</span>
      </div>
    </div>
  </button>
);

export default VideoCard;
