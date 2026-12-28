import { useEffect, useState } from 'react';
import { scripts } from '../data/work';

const Scripts = () => {
  const [selectedScript, setSelectedScript] = useState(null);

  useEffect(() => {
    if (!selectedScript) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedScript(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedScript]);

  return (
    <div className="page">
      <section className="page-hero band-pink">
        <div className="container">
          <span className="eyebrow" style={{ color: 'var(--gold)' }}>
            Scripts &amp; writing
          </span>
          <h1 className="page-hero-title display">Before the timeline.</h1>
          <p className="lead" style={{ color: 'rgba(255,255,255,0.94)' }}>
            Some work starts with footage. Some starts with a blank page. Here are {scripts.length}{' '}
            real scripts shaping how I think, write, and structure content — each opens directly in
            Google Docs.
          </p>
        </div>
      </section>

      <section className="band band-paper" style={{ borderBottom: 'none', minHeight: '55vh' }}>
        <div className="container">
          <div className="scripts-grid">
            {scripts.map((item) => {
              const hasDoc = Boolean(item.docUrl);

              const cardContent = (
                <>
                  <div className="script-holes" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>

                  <div className="script-meta-row">
                    <span className="script-num">SCRIPT #{item.num}</span>
                    <span className={`pill ${hasDoc ? 'pill-gold' : 'pill-white'}`}>
                      {item.tag}
                    </span>
                  </div>

                  <h2 className="script-title display">{item.title}</h2>
                  <p className="script-desc">{item.desc}</p>

                  <span className="script-action">
                    {hasDoc ? 'Open Google Doc ↗' : 'View notes & doc slot ↗'}
                  </span>
                </>
              );

              if (hasDoc) {
                return (
                  <a
                    key={item.id}
                    href={item.docUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="script-card"
                  >
                    {cardContent}
                  </a>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  className="script-card"
                  onClick={() => setSelectedScript(item)}
                >
                  {cardContent}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {selectedScript && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="script-modal-title"
          onClick={() => setSelectedScript(null)}
        >
          <div
            className="modal-panel"
            style={{ maxWidth: '640px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <span className="pill pill-pink">
                  Script #{selectedScript.num} · {selectedScript.tag}
                </span>
                <h2 id="script-modal-title" className="modal-title display">
                  {selectedScript.title}
                </h2>
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedScript(null)}
                aria-label="Close script preview"
              >
                ✕
              </button>
            </div>

            <p style={{ fontSize: '1.1rem', lineHeight: 1.6 }}>{selectedScript.desc}</p>

            <div
              style={{
                background: 'var(--paper)',
                border: '2px solid var(--ink)',
                borderRadius: 'var(--radius-sm)',
                padding: '1.1rem 1.25rem',
              }}
            >
              <p className="modal-details-label" style={{ marginBottom: '0.4rem' }}>
                About this script
              </p>
              <p style={{ color: 'var(--ink-soft)' }}>{selectedScript.excerpt}</p>
            </div>

            <p style={{ fontSize: '0.94rem', color: 'var(--ink-soft)' }}>
              Google Doc link not added yet. Paste the real URL into <code>docUrl</code> for{' '}
              <strong>{selectedScript.title}</strong> in <code>src/data/work.js</code> and this
              card will open the document directly.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Scripts;
