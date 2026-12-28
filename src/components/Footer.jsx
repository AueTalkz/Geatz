import { Link } from 'react-router-dom';
import { profile } from '../data/story';

function InstagramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const Footer = () => {
  const activeSocials = profile.socials.filter(
    (item) => Boolean(item.url) && item.label !== 'Instagram'
  );

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Link to="/" className="footer-brand display text-gradient">
              {profile.name}
            </Link>
            <p style={{ marginTop: '0.65rem', color: 'var(--muted)', maxWidth: '42ch' }}>
              {profile.role}. {profile.tanglishLine}
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer" style={{ alignItems: 'center' }}>
            <Link to="/">Home</Link>
            <Link to="/work">Work</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a
              href="https://www.instagram.com/itz_geatz/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Geatz on Instagram"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.4rem 0.75rem',
                borderRadius: '999px',
                border: '1px solid rgba(255,255,255,0.2)',
              }}
            >
              <InstagramIcon />
              <span>Instagram</span>
            </a>
            {activeSocials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer-bottom">
          <span>© 2026 {profile.name} · BUILT AROUND STORIES</span>
          <span>● REC — EDIT · CREATE · THINK</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
