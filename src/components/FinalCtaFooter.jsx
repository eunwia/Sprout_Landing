import { ArrowUp, Download } from 'lucide-react';

export default function FinalCtaFooter({ onOpenDownload }) {
  return (
    <>
      <section className="section" style={{ paddingBottom: 48 }}>
        <div className="container">
          <div className="cta-banner">
            <div>
              <h2
                style={{
                  margin: '0 0 12px',
                  fontSize: 'clamp(28px, 3.8vw, 42px)',
                  fontWeight: 800,
                  lineHeight: 1.1,
                  letterSpacing: '-0.035em',
                }}
              >
                Ready to grow your OJT journey with Inty?
              </h2>
              <p
                style={{
                  margin: '0 0 26px',
                  fontSize: 16.5,
                  lineHeight: 1.55,
                  color: 'var(--text-muted)',
                  maxWidth: 500,
                }}
              >
                We’re putting on the final finishing touches right now. Check
                back soon for the official Android release.
              </p>
              <button
                type="button"
                className="keynote-btn primary"
                onClick={onOpenDownload}
              >
                <Download size={17} />
                <span>Download Sprout (Coming Soon)</span>
              </button>
            </div>

            <img
              src="/assets/inty_milestone_achieved.webp"
              alt="Inty celebrating"
              className="anim-celebrate"
              style={{ width: 152, height: 152, objectFit: 'contain' }}
            />
          </div>
        </div>
      </section>

      <footer className="footer">
        <div
          className="container"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <img
              src="/assets/sprout_reference.webp"
              alt="Sprout"
              style={{ width: 24, height: 24 }}
            />
            <span>Sprout — Your Offline OJT Companion</span>
          </div>
          <a
            href="#top"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              color: 'var(--text)',
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            <ArrowUp size={14} /> Back to top
          </a>
        </div>
      </footer>
    </>
  );
}
