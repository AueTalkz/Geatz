import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import FilmReel from '../components/FilmReel';
import PosterThumb from '../components/PosterThumb';
import VideoModal from '../components/VideoModal';
import { featuredVideos, getCategoryPillClass, videos } from '../data/work';
import { pillars, profile } from '../data/story';

const TIMELINE_CLIPS = [
  { id: '01', label: '01 · Hook', tc: '00:00', style: 'clip-pink' },
  { id: '02', label: '02 · Pacing', tc: '00:03', style: 'clip-blue' },
  { id: '03', label: '03 · Story Beat', tc: '00:18', style: 'clip-gold' },
  { id: '04', label: '04 · Sound Hit', tc: '00:42', style: 'clip-pink' },
  { id: '05', label: '05 · Final Cut', tc: '01:00', style: 'clip-blue' },
];

function formatTimecode(totalSeconds) {
  const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');
  const frames = String((totalSeconds * 7) % 24).padStart(2, '0');
  return `${hrs}:${mins}:${secs}:${frames}`;
}

const Home = () => {
  const [activeVideo, setActiveVideo] = useState(null);
  const [elapsed, setElapsed] = useState(14);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = window.setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const [leadCut, secondCut, thirdCut, fourthCut] = featuredVideos;

  return (
    <div className="page">
      {/* ── VIEWFINDER HERO ── */}
      <section className="hero">
        <div className="hero-grid-lines" aria-hidden="true" />

        <div className="hero-viewfinder">
          <span className="vf-corner vf-tl" aria-hidden="true" />
          <span className="vf-corner vf-tr" aria-hidden="true" />
          <span className="vf-corner vf-bl" aria-hidden="true" />
          <span className="vf-corner vf-br" aria-hidden="true" />

          <div className="hero-hud">
            <span className="hud-pill">
              <span className="rec-dot" aria-hidden="true" />
              <span>REC · {profile.role}</span>
            </span>

            <span className="hud-pill hud-timecode">
              TC {formatTimecode(elapsed)} · 24FPS
            </span>
          </div>

          <div className="hero-stage">
            <div className="hero-stickers">
              <span className="sticker-tag sticker-tilt-l">Cut Fast</span>
              <span className="sticker-tag sticker-tilt-r">Story &gt; Effects</span>
              <span className="sticker-tag sticker-tilt-c">Tamil + EN</span>
            </div>

            <h1 className="hero-wordmark">{profile.name}</h1>

            <p className="hero-kicker">
              {profile.tagline} <strong>{profile.tanglishLine}</strong>
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-gold"
                onClick={() => setActiveVideo(leadCut || videos[0])}
              >
                ▶ Play featured cut
              </button>
              <Link to="/work" className="btn btn-glass">
                Browse all {videos.length} cuts ↗
              </Link>
            </div>
          </div>
        </div>

        {/* Signature 35mm film reel */}
        <FilmReel items={videos} onSelect={setActiveVideo} />
      </section>

      {/* ── NLE TIMELINE RIBBON ── */}
      <div className="timeline-bar" aria-label="Editing workflow rhythm">
        <div className="container">
          <div className="timeline-inner">
            {TIMELINE_CLIPS.map((clip) => (
              <div key={clip.id} className={`timeline-clip ${clip.style}`}>
                <span>{clip.label}</span>
                <span style={{ opacity: 0.72 }}>{clip.tc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── THE DROP: ASYMMETRIC BENTO SHOWCASE ── */}
      <section className="band band-dark">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow" style={{ color: 'var(--gold)' }}>
                <span className="eyebrow-bar" />
                The drop · Featured
              </span>
              <h2 className="section-title display">
                Four cuts to <span className="text-gradient">hook you.</span>
              </h2>
            </div>

            <Link to="/work" className="btn btn-pink">
              Full archive ({videos.length}) ↗
            </Link>
          </div>

          <div className="bento-grid">
            {leadCut && (
              <button
                type="button"
                className="bento-card bento-span-7"
                onClick={() => setActiveVideo(leadCut)}
              >
                <div className="bento-card-media">
                  <PosterThumb video={leadCut} showTitle={false} showPlay={true} />
                </div>
                <div className="bento-card-overlay">
                  <div className="bento-card-row">
                    <span className={`chip ${getCategoryPillClass(leadCut.category)}`}>
                      {leadCut.category}
                    </span>
                    <span className="chip chip-glass">Featured #{leadCut.index}</span>
                  </div>
                  <h3 className="bento-card-title display">{leadCut.title}</h3>
                  {leadCut.note && <p className="bento-card-note">{leadCut.note}</p>}
                  <span className="bento-card-cta">Watch in screening room ↗</span>
                </div>
              </button>
            )}

            {secondCut && (
              <button
                type="button"
                className="bento-card bento-span-5"
                onClick={() => setActiveVideo(secondCut)}
              >
                <div className="bento-card-media">
                  <PosterThumb video={secondCut} showTitle={false} showPlay={true} />
                </div>
                <div className="bento-card-overlay">
                  <div className="bento-card-row">
                    <span className={`chip ${getCategoryPillClass(secondCut.category)}`}>
                      {secondCut.category}
                    </span>
                    <span className="mono" style={{ opacity: 0.68 }}>#{secondCut.index}</span>
                  </div>
                  <h3 className="bento-card-title display">{secondCut.title}</h3>
                  {secondCut.note && <p className="bento-card-note">{secondCut.note}</p>}
                  <span className="bento-card-cta">Watch cut ↗</span>
                </div>
              </button>
            )}

            {thirdCut && (
              <button
                type="button"
                className="bento-card bento-span-12 bento-card-wide"
                onClick={() => setActiveVideo(thirdCut)}
              >
                <div className="bento-card-media">
                  <PosterThumb video={thirdCut} showTitle={false} showPlay={true} />
                </div>
                <div className="bento-card-overlay">
                  <div className="bento-card-row">
                    <span className={`chip ${getCategoryPillClass(thirdCut.category)}`}>
                      {thirdCut.category}
                    </span>
                    <span className="chip chip-glass">Crowd pick #{thirdCut.index}</span>
                  </div>
                  <h3 className="bento-card-title display">{thirdCut.title}</h3>
                  {thirdCut.note && <p className="bento-card-note" style={{ color: 'rgba(255,255,255,0.86)' }}>{thirdCut.note}</p>}
                  <span className="bento-card-cta">Play pop-culture edit ↗</span>
                </div>
              </button>
            )}

            {fourthCut && (
              <button
                type="button"
                className="bento-card bento-span-12 bento-card-wide"
                onClick={() => setActiveVideo(fourthCut)}
              >
                <div className="bento-card-media">
                  <PosterThumb video={fourthCut} showTitle={false} showPlay={true} />
                </div>
                <div className="bento-card-overlay" style={{ background: 'linear-gradient(135deg, #17123f 0%, #3a0b34 100%)' }}>
                  <div className="bento-card-row">
                    <span className={`chip ${getCategoryPillClass(fourthCut.category)}`}>
                      {fourthCut.category}
                    </span>
                    {fourthCut.client && <span className="chip chip-gold">{fourthCut.client}</span>}
                  </div>
                  <h3 className="bento-card-title display">{fourthCut.title}</h3>
                  {fourthCut.note && <p className="bento-card-note" style={{ color: 'rgba(255,255,255,0.86)' }}>{fourthCut.note}</p>}
                  <span className="bento-card-cta">Watch brand &amp; tech cut ↗</span>
                </div>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── PAPER CONTRAST: EDIT / CREATE / THINK ── */}
      <section className="band band-paper">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow" style={{ color: 'var(--pink)' }}>
                <span className="eyebrow-bar" />
                The method
              </span>
              <h2 className="section-title display">Edit. Create. Think.</h2>
            </div>

            <p className="lead" style={{ color: 'var(--muted-dark)', maxWidth: '38ch' }}>
              Flashy transitions expire fast. Hooks, pacing, and honest storytelling don&apos;t.
            </p>
          </div>

          <div className="triad-grid">
            {pillars.map((pillar, i) => {
              const cardClass = i === 0 ? 'triad-gold' : i === 1 ? 'triad-pink' : 'triad-blue';
              return (
                <article key={pillar.slug} className={`triad-card ${cardClass}`}>
                  <span className="mono" style={{ opacity: 0.88 }}>
                    MODULE {pillar.num}
                  </span>
                  <h3 className="triad-title display">{pillar.slug}</h3>
                  <p className="triad-tagline">{pillar.tagline}</p>
                  <p className="triad-desc">{pillar.desc}</p>
                  <Link to={pillar.to} className="triad-link">
                    {pillar.cta} <span aria-hidden="true">↗</span>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CREATOR PULSE + CTA ── */}
      <section className="band band-blue">
        <div className="container">
          <div className="section-head" style={{ marginBottom: '1rem' }}>
            <div>
              <span className="eyebrow" style={{ color: 'var(--gold)' }}>
                <span className="eyebrow-bar" />
                Open for collaborations
              </span>
              <h2 className="section-title display" style={{ maxWidth: '14ch' }}>
                Got raw footage? Let&apos;s make it hit.
              </h2>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
              <Link to="/contact" className="btn btn-gold">
                Start a project ↗
              </Link>
              <Link to="/about" className="btn btn-glass">
                About {profile.name}
              </Link>
            </div>
          </div>

          <div className="pulse-strip">
            <div className="pulse-stat">
              <div className="pulse-num display">{videos.length}</div>
              <div className="pulse-label">Playable edits</div>
            </div>
            <div className="pulse-stat">
              <div className="pulse-num display">{featuredVideos.length}</div>
              <div className="pulse-label">Featured cuts</div>
            </div>
            <div className="pulse-stat">
              <div className="pulse-num display">3</div>
              <div className="pulse-label">Content tracks</div>
            </div>
            <div className="pulse-stat">
              <div className="pulse-num display">2</div>
              <div className="pulse-label">Languages · EN / TA</div>
            </div>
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
