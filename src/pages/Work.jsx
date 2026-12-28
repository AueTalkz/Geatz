import { useMemo, useState } from 'react';
import VideoCard from '../components/VideoCard';
import VideoModal from '../components/VideoModal';
import { CATEGORIES, RATIOS, getCategoryPillClass, videos } from '../data/work';

const Work = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeRatio, setActiveRatio] = useState('All');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [activeVideo, setActiveVideo] = useState(null);

  const countFor = (cat) => (cat === 'All'
    ? videos.length
    : videos.filter((item) => item.category === cat).length);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return videos.filter((item) => {
      const catMatch = activeCategory === 'All' || item.category === activeCategory;
      const ratioMatch = activeRatio === 'All' || item.aspectRatio === activeRatio;
      if (!catMatch || !ratioMatch) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q)
        || item.category.toLowerCase().includes(q)
        || item.aspectRatio.toLowerCase().includes(q)
        || (item.note && item.note.toLowerCase().includes(q))
        || (item.client && item.client.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, activeRatio, query]);

  return (
    <div className="page">
      <section className="page-hero page-hero-dark">
        <div className="container">
          <span className="eyebrow" style={{ color: 'var(--gold)' }}>
            <span className="eyebrow-bar" />
            Editing bin · {videos.length} cuts
          </span>
          <h1 className="page-hero-title display">
            The <span className="text-gradient">Work.</span>
          </h1>
          <p className="lead" style={{ color: 'var(--muted)' }}>
            Filter by category or aspect ratio (`9:16` reels vs `16:9` widescreen), search by title,
            or switch to index mode.
          </p>

          <div className="work-toolbar">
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

            <div className="toolbar-controls">
              <div className="view-toggle" role="group" aria-label="Filter by aspect ratio">
                {RATIOS.map((ratio) => (
                  <button
                    key={ratio}
                    type="button"
                    className={`view-btn ${activeRatio === ratio ? 'active' : ''}`}
                    onClick={() => setActiveRatio(ratio)}
                  >
                    {ratio === 'All' ? 'All Ratios' : ratio}
                  </button>
                ))}
              </div>

              <input
                type="search"
                className="search-input"
                placeholder="Search edits, anime, brands..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search videos"
              />

              <div className="view-toggle" role="group" aria-label="Layout view">
                <button
                  type="button"
                  className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                >
                  Grid
                </button>
                <button
                  type="button"
                  className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                >
                  List
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band band-dark" style={{ minHeight: '55vh' }}>
        <div className="container">
          {filtered.length === 0 ? (
            <div
              style={{
                border: '1.5px solid var(--line-dark)',
                borderRadius: 'var(--radius-lg)',
                background: 'var(--bg-2)',
                padding: '3rem 2rem',
                textAlign: 'center',
              }}
            >
              <p className="display" style={{ fontSize: '2rem', color: 'var(--gold)' }}>
                No matching cuts.
              </p>
              <p style={{ marginTop: '0.5rem', color: 'var(--muted)' }}>
                Try clearing your search or resetting the filters.
              </p>
              <button
                type="button"
                className="btn btn-gold"
                style={{ marginTop: '1.25rem' }}
                onClick={() => {
                  setQuery('');
                  setActiveCategory('All');
                  setActiveRatio('All');
                }}
              >
                Reset filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="video-grid">
              {filtered.map((video) => (
                <VideoCard key={video.id} video={video} onSelect={setActiveVideo} />
              ))}
            </div>
          ) : (
            <div className="index-list">
              {filtered.map((video) => (
                <button
                  key={video.id}
                  type="button"
                  className="index-row"
                  onClick={() => setActiveVideo(video)}
                >
                  <span className="index-num">#{video.index}</span>
                  <div>
                    <div className="index-title">{video.title}</div>
                    {video.note && (
                      <div style={{ color: 'var(--muted)', fontSize: '0.9rem', marginTop: '0.2rem' }}>
                        {video.note}
                      </div>
                    )}
                  </div>
                  <div className="index-meta">
                    <span className="chip chip-glass">
                      {video.aspectRatio}
                    </span>
                    <span className={`chip ${getCategoryPillClass(video.category)}`}>
                      {video.category}
                    </span>
                    <span className="index-play">PLAY ↗</span>
                  </div>
                </button>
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
