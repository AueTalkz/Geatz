import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'Scripts', to: '/scripts' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const Navbar = () => {
  const [menuOpenPath, setMenuOpenPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const menuOpen = menuOpenPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="nav-pill">
          <Link
            to="/"
            className="nav-brand"
            aria-label="Geatz Home"
            onClick={() => setMenuOpenPath(null)}
          >
            <span className="rec-dot" aria-hidden="true" />
            <span>Geatz</span>
          </Link>

          <nav className="nav-desktop" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/contact" className="nav-cta">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </Link>

          <button
            type="button"
            className="nav-menu-btn"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpenPath(menuOpen ? null : pathname)}
          >
            {menuOpen ? 'Close ✕' : 'Menu'}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="nav-mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <nav className="nav-mobile-links" aria-label="Mobile">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMenuOpenPath(null)}
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                <span>{item.label}</span>
                <span aria-hidden="true">↗</span>
              </NavLink>
            ))}
          </nav>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="mono" style={{ color: 'var(--gold)' }}>
              ● REC · EDIT SUITE
            </span>
            <span className="mono" style={{ opacity: 0.68 }}>
              EDIT / CREATE / THINK
            </span>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
