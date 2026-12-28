import { scripts } from '../data/work';

const Scripts = () => (
  <div className="page">
    <section className="page-hero band-pink">
      <div className="container">
        <span className="eyebrow" style={{ color: 'var(--gold)' }}>
          <span className="eyebrow-bar" />
          Screenplay archive · {scripts.length} docs
        </span>
        <h1 className="page-hero-title display">Before the timeline.</h1>
        <p className="lead" style={{ color: 'rgba(255,255,255,0.94)' }}>
          Some edits start with raw footage. Some start with a sharp hook on a blank page. Every
          folio below opens the real Google Doc directly.
        </p>
      </div>
    </section>

    <section className="band band-dark" style={{ minHeight: '58vh' }}>
      <div className="container">
        <div className="scripts-stack">
          {scripts.map((item) => (
            <a
              key={item.id}
              href={item.docUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="script-folio"
            >
              <div className="script-spine">
                <span className="mono" style={{ color: 'rgba(255,255,255,0.72)' }}>
                  SCRIPT
                </span>
                <span className="script-num display">{item.num}</span>
                <span className="chip chip-gold" style={{ width: 'fit-content' }}>
                  {item.tag}
                </span>
              </div>

              <div className="script-body">
                <span className="script-scene">
                  INT. EDIT SUITE — DRAFT {item.num}
                </span>
                <h2 className="script-title display">{item.title}</h2>
                <p style={{ fontSize: '1.05rem', color: 'var(--muted-dark)', maxWidth: '58ch' }}>
                  {item.desc}
                </p>
                {item.excerpt && (
                  <blockquote className="script-excerpt">&ldquo;{item.excerpt}&rdquo;</blockquote>
                )}
              </div>

              <div className="script-cta-col">
                <span className="btn btn-pink">Open Doc ↗</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Scripts;
