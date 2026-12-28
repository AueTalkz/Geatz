import { useState } from 'react';
import {
  education,
  experience,
  principles,
  profile,
  skills,
  story,
  tools,
} from '../data/story';

const About = () => {
  const [lang, setLang] = useState('en');
  const lines = lang === 'en' ? story.en : story.ta;
  const kicker = lang === 'en' ? story.enKicker : story.taKicker;
  const hasResume = education.length > 0 || experience.length > 0;

  return (
    <div className="page">
      <section className="page-hero band-gold">
        <div className="container">
          <div className="about-hero-grid">
            <div>
              <span className="eyebrow" style={{ color: 'var(--ink)' }}>
                <span className="eyebrow-bar" />
                About {profile.name}
              </span>
              <h1 className="page-hero-title display">
                So, who is {profile.name}?
              </h1>

              {/* Inspiring 2-liner intro */}
              <div style={{ marginTop: '1.15rem', maxWidth: '58ch', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {profile.twoLiner.map((line, idx) => (
                  <p
                    key={idx}
                    style={{
                      fontSize: 'clamp(1.06rem, 1.7vw, 1.28rem)',
                      fontWeight: idx === 0 ? 700 : 500,
                      lineHeight: 1.4,
                    }}
                  >
                    {line}
                  </p>
                ))}
              </div>

              <div className="lang-switch" role="group" aria-label="Story language" style={{ marginTop: '1.35rem' }}>
                <button
                  type="button"
                  className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                  aria-pressed={lang === 'en'}
                  onClick={() => setLang('en')}
                >
                  CH 01 · English
                </button>
                <button
                  type="button"
                  className={`lang-btn ${lang === 'ta' ? 'active' : ''}`}
                  aria-pressed={lang === 'ta'}
                  onClick={() => setLang('ta')}
                >
                  CH 02 · Tanglish
                </button>
              </div>
            </div>

            <div className="creator-portrait-card">
              <img
                src={profile.portrait}
                alt={`${profile.name} — ${profile.role}`}
                className="creator-portrait-img"
              />
              <div className="creator-portrait-scrim" aria-hidden="true" />

              <div className="creator-portrait-top">
                <span className="chip chip-pink">● On air</span>
                <span className="chip chip-glass">EDIT SUITE</span>
              </div>

              <div className="creator-portrait-bottom">
                <div className="display text-gradient" style={{ fontSize: 'clamp(2.4rem, 5vw, 3.3rem)' }}>
                  {profile.name}
                </div>
                <p className="mono" style={{ color: 'var(--gold)', fontSize: '0.72rem' }}>
                  {profile.role}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STORY ── */}
      <section className="band band-dark">
        <div className="container">
          <div className="story-stack">
            {lines.map((line, index) => (
              <p key={`${lang}-${index}`} className="story-line">
                {line}
              </p>
            ))}
            <p className="story-line story-kicker">{kicker}</p>
          </div>
        </div>
      </section>

      {/* ── 5 CREATOR RULES ── */}
      <section className="band band-paper">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow" style={{ color: 'var(--blue)' }}>
                <span className="eyebrow-bar" />
                Principles
              </span>
              <h2 className="section-title display">How I think about content.</h2>
            </div>
          </div>

          <div className="principles-list">
            {principles.map((item) => (
              <div key={item.num} className="principle-row">
                <span className="principle-num">{item.num}</span>
                <div>
                  <h3 className="principle-title display">{item.title}</h3>
                  <p className="principle-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EDIT SUITE DECK: SKILLS & TOOLS ── */}
      <section className="band band-elevated">
        <div className="container">
          <div className="two-col-grid">
            <div>
              <span className="eyebrow" style={{ color: 'var(--pink-bright)' }}>
                <span className="eyebrow-bar" />
                Skills
              </span>
              <h2 className="section-title display" style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.5rem)' }}>
                What I bring.
              </h2>
              <div className="deck-grid">
                {skills.map((skill, idx) => (
                  <div key={skill} className="deck-key">
                    <span className="deck-key-code">SKL-{String(idx + 1).padStart(2, '0')}</span>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="eyebrow" style={{ color: 'var(--gold)' }}>
                <span className="eyebrow-bar" />
                Toolkit
              </span>
              <h2 className="section-title display" style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.5rem)' }}>
                What I cut on.
              </h2>
              <div className="deck-grid">
                {tools.map((tool, idx) => (
                  <div key={tool} className="deck-key">
                    <span className="deck-key-code">APP-{String(idx + 1).padStart(2, '0')}</span>
                    <span>{tool}</span>
                  </div>
                ))}
              </div>
              <p style={{ marginTop: '1.25rem', color: 'var(--muted)' }}>
                Tools stay secondary to pacing, clarity, and story.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── RESUME: EDUCATION & WORK (rendered when populated in src/data/story.js) ── */}
      {hasResume && (
        <section className="band band-paper">
          <div className="container">
            <div className="two-col-grid">
              {education.length > 0 && (
                <div>
                  <span className="eyebrow" style={{ color: 'var(--blue)' }}>
                    <span className="eyebrow-bar" />
                    Education
                  </span>
                  <div className="resume-list">
                    {education.map((item, idx) => (
                      <div key={idx} className="resume-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', fontWeight: 800 }}>
                          <span>{item.title}</span>
                          <span style={{ color: 'var(--pink)' }}>{item.year}</span>
                        </div>
                        <p style={{ color: 'var(--muted-dark)', marginTop: '0.25rem' }}>{item.place}</p>
                        {item.note && <p style={{ color: 'var(--muted-dark)', marginTop: '0.25rem' }}>{item.note}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {experience.length > 0 && (
                <div>
                  <span className="eyebrow" style={{ color: 'var(--pink)' }}>
                    <span className="eyebrow-bar" />
                    Work
                  </span>
                  <div className="resume-list">
                    {experience.map((item, idx) => (
                      <div key={idx} className="resume-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', fontWeight: 800 }}>
                          <span>{item.title}</span>
                          <span style={{ color: 'var(--blue)' }}>{item.year}</span>
                        </div>
                        <p style={{ color: 'var(--muted-dark)', marginTop: '0.25rem' }}>{item.place}</p>
                        {item.note && <p style={{ color: 'var(--muted-dark)', marginTop: '0.25rem' }}>{item.note}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default About;
