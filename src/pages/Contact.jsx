import { useState } from 'react';
import { profile } from '../data/story';

const BRIEF_TYPES = [
  { id: 'Short-form edit', subject: 'Short-form Edit Inquiry' },
  { id: 'YouTube video', subject: 'YouTube Video Edit Inquiry' },
  { id: 'Brand & tech', subject: 'Brand / Tech Project Inquiry' },
  { id: 'Collab', subject: 'Creative Collab Idea' },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [selectedBrief, setSelectedBrief] = useState(BRIEF_TYPES[0]);
  const activeSocials = profile.socials.filter((item) => Boolean(item.url));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(selectedBrief.subject)}&body=${encodeURIComponent(
    `Hey Geatz,\n\nI'm reaching out about a ${selectedBrief.id.toLowerCase()}. Here's the quick idea:\n\n- Footage / channel link:\n- Goal / vibe:\n- Target timeline:\n`
  )}`;

  return (
    <div className="page">
      <section
        className="page-hero band-blue"
        style={{
          minHeight: 'calc(100vh - 120px)',
          display: 'flex',
          alignItems: 'center',
          borderBottom: 'none',
        }}
      >
        <div className="container">
          <span className="eyebrow" style={{ color: 'var(--gold)' }}>
            <span className="eyebrow-bar" />
            ● Available for edits &amp; collabs
          </span>

          <h1
            className="page-hero-title display"
            style={{ maxWidth: '13ch', marginBottom: '1.25rem' }}
          >
            Let&apos;s make it worth watching.
          </h1>

          <p className="lead" style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '2.5rem' }}>
            Got footage sitting on a drive, a channel that needs sharper pacing, or a wild idea
            worth scripting? Slide into the inbox directly.
          </p>

          <div className="contact-layout">
            <div className="contact-email-card">
              <span className="chip chip-pink" style={{ width: 'fit-content' }}>
                Direct inbox
              </span>

              <a href={`mailto:${profile.email}`} className="contact-email-link display">
                {profile.email}
              </a>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <a href={`mailto:${profile.email}`} className="btn btn-gold">
                  Send email ↗
                </a>
                <button type="button" className="btn btn-outline-dark" onClick={copyEmail}>
                  {copied ? 'Copied ✓' : 'Copy email'}
                </button>
              </div>

              {activeSocials.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', paddingTop: '0.5rem', borderTop: '1px solid var(--line-light)' }}>
                  {activeSocials.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ink"
                    >
                      {social.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="brief-card">
              <span className="mono" style={{ color: 'var(--gold)' }}>
                Quick brief launcher
              </span>
              <h2 className="display" style={{ fontSize: '2rem', lineHeight: 0.94 }}>
                What are we making?
              </h2>

              <div className="brief-options" role="group" aria-label="Project type">
                {BRIEF_TYPES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`brief-chip ${selectedBrief.id === item.id ? 'active' : ''}`}
                    onClick={() => setSelectedBrief(item)}
                  >
                    {item.id}
                  </button>
                ))}
              </div>

              <p style={{ color: 'var(--muted)', fontSize: '0.94rem' }}>
                Opens your email app pre-filled with a clean{' '}
                <strong style={{ color: 'var(--white)' }}>{selectedBrief.id}</strong> template so
                you can send it in seconds.
              </p>

              <a href={mailtoHref} className="btn btn-pink" style={{ width: 'fit-content' }}>
                Launch email draft ↗
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
