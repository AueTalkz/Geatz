import { useState } from 'react';
import VideoCard from '../components/VideoCard';
import VideoModal from '../components/VideoModal';
import { CATEGORIES, videos } from '../data/work';

const Work = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeVideo, setActiveVideo] = useState(null);

  const filtered = activeCategory === 'All'
    ? videos
    : videos.filter((item) => item.category === activeCategory);

  const countFor = (cat) => (cat === 'All'
    ? videos.length
    : videos.filter((item) => item.category === cat).length);

  return (
    <div className="page">
      <section className="page-hero band-ink">
        <div className="container">
          <span className="eyebrow" style={{ color: 'var(--gold)' }}>
            Work archive
          </span>
          <h1 className="page-hero-title display">All edits.</h1>
          <p className="lead" style={{ color: 'rgba(255,255,255,0.88)' }}>
            Every video opens right here in one player — use the arrow keys or buttons to flip
            through cuts like a screening room.
          </p>

          <div className="filter-row" role="tablist" aria-label="Filter videos by category">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-pill ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  <span>{category}</span>
                  <span className="filter-count">{countFor(category)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band band-paper" style={{ borderBottom: 'none', minHeight: '55vh' }}>
        <div className="container">
          {filtered.length === 0 ? (
            <div
              style={{
                border: 'var(--border)',
                borderRadius: 'var(--radius-md)',
                background: 'var(--white)',
                padding: '3rem 2rem',
                textAlign: 'center',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <p className="display" style={{ fontSize: '2rem' }}>
                Nothing in {activeCategory} yet.
              </p>
              <p style={{ marginTop: '0.5rem', color: 'var(--ink-soft)' }}>
                Add a cut in <code>src/data/work.js</code> with category &lsquo;{activeCategory}&rsquo;.
              </p>
            </div>
          ) : (
            <div className="video-grid video-grid-3">
              {filtered.map((video) => (
                <VideoCard key={video.id} video={video} onSelect={setActiveVideo} />
              ))}
            </div>
          )}
        </div>
      </section>

      <VideoModal
        video={activeVideo}
        items={filtered}
        onClose={() => setActiveVideo(null)}
        onSelect={setActiveVideo}
      />
    </div>
  );
};

export default Work;
