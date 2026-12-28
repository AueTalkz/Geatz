import PosterThumb from './PosterThumb';

const SPROCKET_COUNT = 36;

const FilmReel = ({ items, onSelect }) => {
  if (!items || items.length === 0) return null;

  // Duplicate the sequence enough times so wide screens see a continuous reel loop.
  const baseSet = items.length < 4 ? [...items, ...items] : items;
  const loopItems = [...baseSet, ...baseSet];

  return (
    <div className="reel-shell" aria-label="Video reel strip">
      <div className="reel-holes" aria-hidden="true">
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
              <div className="reel-frame-meta">
                <span className="reel-frame-title">{item.title}</span>
                <span className="reel-frame-index">#{item.index}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="reel-holes" aria-hidden="true">
        {Array.from({ length: SPROCKET_COUNT }, (_, i) => (
          <span key={i} />
        ))}
      </div>
    </div>
  );
};

export default FilmReel;
