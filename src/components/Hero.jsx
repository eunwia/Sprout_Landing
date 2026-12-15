import {
  Download,
  Flame,
  Smartphone,
  Sparkles,
  WifiOff,
  HardDrive,
  Heart,
} from 'lucide-react';

export default function Hero({ onOpenDownload }) {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <div className="section-badge">
            <Sparkles size={15} />
            <span>Your Cute Offline OJT Buddy</span>
          </div>

          <h1 className="hero-title">
            Not another boring{' '}
            <span className="highlight">OJT spreadsheet.</span>
          </h1>

          <p className="hero-desc">
            Meet <strong>Inty the Sprout</strong> — a playful, Duolingo-style
            internship companion that turns your 300–500 OJT hours, daily
            journals, and paperwork checklists into a cozy daily adventure.
          </p>

          <div className="hero-ctas">
            <button
              type="button"
              className="chunky-btn primary"
              onClick={onOpenDownload}
            >
              <Download size={18} />
              <span>Download for Android</span>
            </button>

            <a href="#snapshots" className="chunky-btn outline">
              <Smartphone size={18} />
              <span>Explore App Snapshots</span>
            </a>
          </div>

          <div className="hero-pills">
            <span className="mini-pill">
              <WifiOff size={14} color="#58CC02" />
              100% Offline
            </span>
            <span className="mini-pill">
              <HardDrive size={14} color="#1CB0F6" />
              ~17 MB Lightweight
            </span>
            <span className="mini-pill">
              <Heart size={14} color="#FF4B4B" />
              Made for Students
            </span>
          </div>
        </div>

        {/* Hero Phone Preview */}
        <div className="hero-visual">
          <div className="hero-blob" />

          <div className="floating-chip top-left anim-float">
            <Flame size={18} color="#FF9600" fill="#FF9600" />
            <span>7-Day Streak!</span>
          </div>

          <div className="floating-chip bottom-right anim-float-slow">
            <Sparkles size={17} color="#FFC800" fill="#FFC800" />
            <span>+25 XP / hr</span>
          </div>

          <div className="phone-frame">
            <div className="phone-notch" />
            <div className="phone-screen">
              <div className="phone-status">
                <span>9:41</span>
                <span>100% Offline</span>
              </div>

              <div className="phone-body">
                {/* Top stats row */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span style={{ fontWeight: 900, fontSize: 15 }}>
                    Sprout Path
                  </span>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <span
                      style={{
                        background: 'var(--amber-soft)',
                        border: '1.5px solid var(--amber)',
                        color: 'var(--orange-shadow)',
                        borderRadius: 10,
                        padding: '2px 8px',
                        fontSize: 11,
                        fontWeight: 900,
                      }}
                    >
                      🔥 7
                    </span>
                    <span
                      style={{
                        background: 'var(--primary-soft)',
                        border: '1.5px solid var(--primary)',
                        color: 'var(--primary-shadow)',
                        borderRadius: 10,
                        padding: '2px 8px',
                        fontSize: 11,
                        fontWeight: 900,
                      }}
                    >
                      ⚡ 1,240 XP
                    </span>
                  </div>
                </div>

                {/* Progress Card */}
                <div
                  className="chunky-card"
                  style={{ padding: 12, borderRadius: 16 }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 12,
                      fontWeight: 900,
                      marginBottom: 6,
                    }}
                  >
                    <span>Sapling • Lv. 6</span>
                    <span style={{ color: 'var(--primary)' }}>186 / 300 hrs</span>
                  </div>
                  <div
                    style={{
                      height: 11,
                      borderRadius: 99,
                      background: 'var(--border)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: '62%',
                        height: '100%',
                        background: 'var(--primary)',
                        borderRadius: 99,
                      }}
                    />
                  </div>
                </div>

                {/* Winding Milestone Path with Inty */}
                <div
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'space-evenly',
                    padding: '6px 0',
                  }}
                >
                  <div
                    style={{
                      alignSelf: 'flex-start',
                      marginLeft: 26,
                      background: 'var(--primary)',
                      color: '#fff',
                      border: '2px solid var(--primary-shadow)',
                      boxShadow: '0 4px 0 var(--primary-shadow)',
                      borderRadius: 99,
                      padding: '6px 14px',
                      fontSize: 11,
                      fontWeight: 900,
                    }}
                  >
                    ✓ Week 4 • 160h
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      background: 'var(--surface)',
                      border: '2px solid var(--primary)',
                      borderRadius: 18,
                      padding: '8px 12px',
                      boxShadow: '0 4px 0 var(--primary-shadow)',
                    }}
                  >
                    <img
                      src="/assets/inty_workstation.webp"
                      alt="Inty at workstation"
                      className="anim-float"
                      style={{ width: 66, height: 66, objectFit: 'contain' }}
                    />
                    <div>
                      <div
                        style={{
                          fontSize: 11,
                          fontWeight: 900,
                          color: 'var(--primary)',
                        }}
                      >
                        CURRENT WEEK
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 900 }}>
                        Week 5 • 26/40h
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          color: 'var(--text-muted)',
                        }}
                      >
                        Keep growing! 🌱
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      alignSelf: 'flex-end',
                      marginRight: 22,
                      background: 'var(--surface)',
                      color: 'var(--text-muted)',
                      border: '2px solid var(--border)',
                      boxShadow: '0 4px 0 var(--border-dark)',
                      borderRadius: 99,
                      padding: '6px 14px',
                      fontSize: 11,
                      fontWeight: 900,
                    }}
                  >
                    🔒 Week 6 • 240h
                  </div>
                </div>
              </div>

              <div className="phone-nav">
                <div className="phone-nav-item active">🌱 Path</div>
                <div className="phone-nav-item">⏱️ Log</div>
                <div className="phone-nav-item">📋 Docs</div>
                <div className="phone-nav-item">🪪 Profile</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
