import PosterThumb from './PosterThumb';

const SPROCKET_COUNT = 42;

const FilmReel = ({ items, onSelect }) => {
  if (!items || items.length === 0) return null;
  const loopItems = [...items, ...items];

  return (
    <div className="reel-band" aria-label="Scrolling film reel of videos">
      <div className="reel-sprockets" aria-hidden="true">
        {Array.from({ length: SPROCKET_COUNT }, (_, i) => (
          <span key={i} />
        ))}
      </div>

      <div className="reel-viewport">
        <div className="reel-track">
          {loopItems.map((item, i) => (
            <button
              key={`${item.id}-${i}`}
              type="button"
              className="reel-frame"
              onClick={() => onSelect(item)}
              aria-label={`Play ${item.title}`}
            >
              <div className="reel-frame-media">
                <PosterThumb video={item} showTitle={false} showPlay={true} />
              </div>
              <div className="reel-frame-foot">
                <span className="reel-frame-title">{item.title}</span>
                <span className="reel-frame-idx">#{item.index}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="reel-sprockets" aria-hidden="true">
        {Array.from({ length: SPROCKET_COUNT }, (_, i) => (
          <span key={i} />
        ))}
      </div>
    </div>
  );
};

export default FilmReel;
