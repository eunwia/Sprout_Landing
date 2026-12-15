import { Download, ArrowUp } from 'lucide-react';

export default function FinalCtaFooter({ onOpenDownload }) {
  return (
    <>
      <section className="section" style={{ paddingBottom: 32 }}>
        <div className="container">
          <div className="cta-banner">
            <div>
              <h2
                style={{
                  margin: '0 0 10px',
                  fontSize: 'clamp(26px, 3.6vw, 38px)',
                  fontWeight: 900,
                  lineHeight: 1.15,
                }}
              >
                Ready to grow your OJT journey with Inty?
              </h2>
              <p
                style={{
                  margin: '0 0 22px',
                  fontSize: 16,
                  fontWeight: 800,
                  color: 'var(--text-muted)',
                  maxWidth: 520,
                }}
              >
                We’re putting on the final finishing touches right now. Check
                back soon for the official release!
              </p>
              <button
                type="button"
                className="chunky-btn primary"
                onClick={onOpenDownload}
              >
                <Download size={18} />
                <span>Download Sprout (Coming Soon)</span>
              </button>
            </div>

            <img
              src="/assets/inty_milestone_achieved.webp"
              alt="Inty celebrating"
              className="anim-celebrate"
              style={{ width: 150, height: 150, objectFit: 'contain' }}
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
              style={{ width: 26, height: 26 }}
            />
            <span>Sprout — Your Playful Offline OJT Companion</span>
          </div>
          <a
            href="#top"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              color: 'var(--primary)',
              fontSize: 13,
              fontWeight: 900,
            }}
          >
            <ArrowUp size={14} /> Back to top
          </a>
        </div>
      </footer>
    </>
  );
}
