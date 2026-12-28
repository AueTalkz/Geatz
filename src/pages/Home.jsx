import { useState } from 'react';
import { Link } from 'react-router-dom';
import FilmReel from '../components/FilmReel';
import VideoCard from '../components/VideoCard';
import VideoModal from '../components/VideoModal';
import { featuredVideos, videos } from '../data/work';
import { pillars, profile } from '../data/story';

const Home = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <div className="page">
      {/* ── HERO + SIGNATURE FILM REEL ── */}
      <section className="hero">
        <div className="hero-grid-bg" aria-hidden="true" />

        <div className="container">
          <div className="hero-top-meta">
            <span className="pill pill-gold">{profile.role}</span>
            <span className="hero-stamp">Showreel · {videos.length} cuts</span>
          </div>

          <div className="hero-wordmark-wrap">
            <h1 className="hero-wordmark">{profile.name}</h1>
          </div>

          <div className="hero-copy-row">
            <p className="lead">
              {profile.tagline} <strong style={{ color: 'var(--gold)' }}>{profile.tanglishLine}</strong>
            </p>

            <div className="hero-ctas">
              <Link to="/work" className="btn btn-gold">
                Watch all work ↗
              </Link>
              <Link to="/contact" className="btn btn-ghost-light">
                Say hi
              </Link>
            </div>
          </div>
        </div>

        <FilmReel items={videos} onSelect={setActiveVideo} />

        <div className="container">
          <div className="reel-caption">
            <span>Hover any frame to pause · click to watch</span>
            <span>Edit · Create · Think</span>
          </div>
        </div>
      </section>

      {/* ── FOUR SELECTED VIDEOS ── */}
      <section className="band band-white">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow" style={{ color: 'var(--pink)' }}>
                Selected cuts
              </span>
              <h2 className="section-title display">Four to start with.</h2>
            </div>

            <Link to="/work" className="btn btn-blue">
              See all work ↗
            </Link>
          </div>

          <div className="video-grid">
            {featuredVideos.map((video) => (
              <VideoCard key={video.id} video={video} onSelect={setActiveVideo} />
            ))}
          </div>
        </div>
      </section>

      {/* ── EDIT / CREATE / THINK ── */}
      <section className="band band-paper">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow" style={{ color: 'var(--blue)' }}>
                How I work
              </span>
              <h2 className="section-title display">Edit. Create. Think.</h2>
            </div>
          </div>

          <div className="triad-grid">
            {pillars.map((pillar) => (
              <article key={pillar.slug} className={`triad-card ${pillar.theme}`}>
                <span className="triad-num">{pillar.num}</span>
                <h3 className="triad-title display">{pillar.slug}</h3>
                <p className="triad-tagline">{pillar.tagline}</p>
                <p className="triad-desc">{pillar.desc}</p>
                <Link to={pillar.to} className="triad-link">
                  {pillar.cta} <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT CTA BAND ── */}
      <section className="band band-blue" style={{ borderBottom: 'none' }}>
        <div
          className="container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '2rem',
          }}
        >
          <div>
            <span className="eyebrow" style={{ color: 'var(--gold)' }}>
              Open for edits &amp; collabs
            </span>
            <h2 className="section-title display" style={{ maxWidth: '14ch' }}>
              Got footage? Let&apos;s make it hit.
            </h2>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
            <a href={`mailto:${profile.email}`} className="btn btn-gold">
              {profile.email} ↗
            </a>
            <Link to="/scripts" className="btn btn-ghost-light">
              Read scripts
            </Link>
          </div>
        </div>
      </section>

      <VideoModal
        video={activeVideo}
        items={videos}
        onClose={() => setActiveVideo(null)}
        onSelect={setActiveVideo}
      />
    </div>
  );
};

export default Home;
