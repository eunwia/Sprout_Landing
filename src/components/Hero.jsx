import { Download, HardDrive, Heart, Smartphone, WifiOff } from 'lucide-react';

export default function Hero({ onOpenDownload }) {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-centered">
          <div className="hero-mascot-pill">
            <img
              src="/assets/inty_stand_still.webp"
              alt="Inty the Sprout"
              className="anim-float-slow"
            />
            <span>Meet Inty — your offline OJT companion</span>
          </div>

          <h1 className="hero-title">
            Not another boring{' '}
            <span className="highlight">OJT spreadsheet.</span>
          </h1>

          <p className="hero-desc">
            Track your 300–500 internship hours, daily journals, and signed
            paperwork in one calm, playful pocket app — with Inty cheering every
            shift along the way.
          </p>

          <div className="hero-ctas">
            <button
              type="button"
              className="keynote-btn primary"
              onClick={onOpenDownload}
            >
              <Download size={17} />
              <span>Download for Android</span>
            </button>

            <a href="#snapshots" className="keynote-btn outline">
              <Smartphone size={17} />
              <span>See it in action</span>
            </a>
          </div>

          <div className="hero-pills">
            <span className="mini-pill">
              <WifiOff size={14} color="var(--primary)" />
              100% Offline
            </span>
            <span className="mini-pill">
              <HardDrive size={14} color="var(--sky)" />
              ~17 MB Lightweight
            </span>
            <span className="mini-pill">
              <Heart size={14} color="var(--error)" />
              Made for Students
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
