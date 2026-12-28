import { useState } from 'react';
import { profile } from '../data/story';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const activeSocials = profile.socials.filter((item) => Boolean(item.url));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="page">
      <section
        className="band band-blue"
        style={{
          borderBottom: 'none',
          minHeight: 'calc(100vh - 68px)',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div className="container">
          <span className="eyebrow" style={{ color: 'var(--gold)' }}>
            Contact
          </span>

          <h1
            className="page-hero-title display"
            style={{ maxWidth: '13ch', marginBottom: '1.25rem' }}
          >
            Let&apos;s make it worth watching.
          </h1>

          <p className="lead" style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '2.25rem' }}>
            Got a video that needs editing, an idea that needs shaping, or a channel that needs a
            sharper voice? Shoot me an email directly.
          </p>

          <div className="contact-email-card">
            <span className="pill pill-pink" style={{ width: 'fit-content' }}>
              Direct email
            </span>

            <a href={`mailto:${profile.email}`} className="contact-email-link">
              {profile.email}
            </a>

            <div className="contact-actions">
              <a href={`mailto:${profile.email}`} className="btn btn-gold">
                Send email ↗
              </a>
              <button type="button" className="btn btn-white" onClick={copyEmail}>
                {copied ? 'Copied!' : 'Copy email'}
              </button>
            </div>
          </div>

          {activeSocials.length > 0 && (
            <div className="socials-row">
              {activeSocials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost-light"
                >
                  {social.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Contact;
