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
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: '1.5rem',
            }}
          >
            <div>
              <span className="eyebrow" style={{ color: 'var(--ink)' }}>
                About {profile.name}
              </span>
              <h1 className="page-hero-title display">So, who is Geatz?</h1>
            </div>

            <div className="lang-switch" role="group" aria-label="Story language">
              <button
                type="button"
                className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                aria-pressed={lang === 'en'}
                onClick={() => setLang('en')}
              >
                English
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === 'ta' ? 'active' : ''}`}
                aria-pressed={lang === 'ta'}
                onClick={() => setLang('ta')}
              >
                Tanglish
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── STORY ── */}
      <section className="band band-white">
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

      {/* ── PRINCIPLES ── */}
      <section className="band band-paper">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow" style={{ color: 'var(--blue)' }}>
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

      {/* ── SKILLS & TOOLS ── */}
      <section className="band band-white" style={{ borderBottom: hasResume ? undefined : 'none' }}>
        <div className="container">
          <div className="two-col-grid">
            <div>
              <span className="eyebrow" style={{ color: 'var(--pink)' }}>
                Skills
              </span>
              <h2 className="section-title display" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)' }}>
                What I bring.
              </h2>
              <div className="sticker-cloud">
                {skills.map((skill) => (
                  <span key={skill} className="sticker-item">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="eyebrow" style={{ color: 'var(--blue)' }}>
                Tools
              </span>
              <h2 className="section-title display" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)' }}>
                What I cut on.
              </h2>
              <div className="sticker-cloud">
                {tools.map((tool) => (
                  <span key={tool} className="sticker-item">
                    {tool}
                  </span>
                ))}
              </div>
              <p style={{ marginTop: '1.25rem', color: 'var(--ink-soft)', fontSize: '1rem' }}>
                Tools stay secondary to pacing, clarity, and story.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── EDUCATION & WORK (rendered when populated in src/data/story.js) ── */}
      {hasResume && (
        <section className="band band-paper" style={{ borderBottom: 'none' }}>
          <div className="container">
            <div className="two-col-grid">
              {education.length > 0 && (
                <div>
                  <span className="eyebrow" style={{ color: 'var(--blue)' }}>
                    Education
                  </span>
                  <div className="resume-list">
                    {education.map((item, idx) => (
                      <div key={idx} className="resume-card">
                        <div className="resume-card-head">
                          <span>{item.title}</span>
                          <span style={{ color: 'var(--pink)' }}>{item.year}</span>
                        </div>
                        <p className="resume-card-sub">{item.place}</p>
                        {item.note && <p className="resume-card-sub">{item.note}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {experience.length > 0 && (
                <div>
                  <span className="eyebrow" style={{ color: 'var(--pink)' }}>
                    Work
                  </span>
                  <div className="resume-list">
                    {experience.map((item, idx) => (
                      <div key={idx} className="resume-card">
                        <div className="resume-card-head">
                          <span>{item.title}</span>
                          <span style={{ color: 'var(--blue)' }}>{item.year}</span>
                        </div>
                        <p className="resume-card-sub">{item.place}</p>
                        {item.note && <p className="resume-card-sub">{item.note}</p>}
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
