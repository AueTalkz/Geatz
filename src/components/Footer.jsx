import { Link } from 'react-router-dom';
import { profile } from '../data/story';

const Footer = () => {
  const activeSocials = profile.socials.filter((item) => Boolean(item.url));

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <div>
            <Link to="/" className="footer-brand display">
              {profile.name}
            </Link>
            <p style={{ marginTop: '0.5rem', opacity: 0.85, maxWidth: '40ch' }}>
              {profile.role}. {profile.tanglishLine}
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer">
            <Link to="/">Home</Link>
            <Link to="/work">Work</Link>
            <Link to="/scripts">Scripts</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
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
          <span>© 2026 {profile.name}</span>
          <span>Edit · Create · Think</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
