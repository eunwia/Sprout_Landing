import { Award, Leaf, Sparkles, Sprout, Trees } from 'lucide-react';
import { BADGES, RANKS } from '../data/sproutData';

const RANK_ICONS = [Sprout, Leaf, Trees, Sparkles];

export default function RanksAndStory() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Level up from Seedling to Tree.</h2>
          <p className="section-subtitle">
            Every clocked hour, daily reflection, and approved document earns XP
            and Leaf Coins — gently rewarding consistency without pressure.
          </p>
        </div>

        <div className="ranks-grid">
          {RANKS.map((rank, i) => {
            const Icon = RANK_ICONS[i];
            return (
              <div key={rank.name} className="keynote-card interactive rank-card">
                <div className="rank-icon" style={{ background: rank.soft }}>
                  <Icon size={24} color={rank.color} />
                </div>
                <h3 style={{ margin: '0 0 4px', fontSize: 18, fontWeight: 700 }}>
                  {rank.name}
                </h3>
                <div
                  style={{
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: rank.color,
                    marginBottom: 8,
                  }}
                >
                  {rank.xp}
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: 13.5,
                    color: 'var(--text-muted)',
                    lineHeight: 1.45,
                  }}
                >
                  {rank.tagline}
                </p>
              </div>
            );
          })}
        </div>

        {/* Earnable Badges */}
        <div className="badges-row">
          {BADGES.map((b) => (
            <span key={b.title} className="badge-chip">
              <Award size={15} color={b.color} />
              <span>{b.title}</span>
            </span>
          ))}
        </div>

        {/* Keynote Black Breakout Founder Card */}
        <div className="founder-showcase-wrap">
          <div className="founder-black-card">
            <img
              src="/assets/inty_searching.webp"
              alt="Inty peeking over the story card"
              className="founder-perched-mascot anim-float-slow"
            />

            <div className="founder-black-copy">
              <h3>
                I hated OJT spreadsheets.
                <br />
                So I made Sprout.
              </h3>
              <p>
                Tracking 300+ internship hours, daily logs, and signed paperwork
                across scattered notebooks and spreadsheets felt like extra
                homework. I wanted an offline buddy that does the heavy lifting:
                a friend who keeps every shift on track and celebrates your
                progress without stress. So I built it — and I want to share it
                with every intern.
              </p>
              <div className="founder-sig">Sprout</div>
            </div>

            {/* Tilted Breakout Phone Mockup */}
            <div className="founder-phone-wrap" aria-hidden="true">
              <div className="founder-phone">
                <div className="founder-phone-island" />
                <div className="founder-phone-screen">
                  <div className="fp-top-dark">
                    <div className="fp-status">
                      <span>9:41</span>
                      <span>100%</span>
                    </div>
                    <div className="fp-header-row">
                      <img src="/assets/sprout_reference.webp" alt="" />
                      <div className="fp-pills">
                        <span>Today</span>
                        <span>🔥 14</span>
                      </div>
                    </div>
                    <div className="fp-hero-stat">
                      <span className="fp-pct-pill">62% completed</span>
                      <div className="fp-big-num">186.5 hrs</div>
                    </div>
                  </div>

                  <div className="fp-green-band">
                    <div>
                      <small>Logged</small>
                      <strong>186.5 h</strong>
                    </div>
                    <img
                      src="/assets/inty_milestone_achieved.webp"
                      alt=""
                      className="fp-band-mascot"
                    />
                    <div style={{ textAlign: 'right' }}>
                      <small>Left</small>
                      <strong>113.5 h</strong>
                    </div>
                  </div>

                  <div className="fp-white-body">
                    <div className="fp-mini-metrics">
                      <div>
                        <span className="fp-m-label">Hours</span>
                        <div className="fp-m-bar">
                          <i style={{ width: '62%', background: '#34C759' }} />
                        </div>
                        <span className="fp-m-val">
                          <b>186</b>/300
                        </span>
                      </div>
                      <div>
                        <span className="fp-m-label">Logs</span>
                        <div className="fp-m-bar">
                          <i style={{ width: '80%', background: '#007AFF' }} />
                        </div>
                        <span className="fp-m-val">
                          <b>24</b>/30
                        </span>
                      </div>
                      <div>
                        <span className="fp-m-label">Docs</span>
                        <div className="fp-m-bar">
                          <i style={{ width: '67%', background: '#F59E0B' }} />
                        </div>
                        <span className="fp-m-val">
                          <b>4</b>/6
                        </span>
                      </div>
                    </div>

                    <div className="fp-rank-box">
                      <div>
                        <div className="fp-rank-num">1,240 XP</div>
                        <div className="fp-rank-sub">Rank: Sapling</div>
                      </div>
                      <img src="/assets/inty_clock_in.webp" alt="" />
                    </div>
                    <div className="fp-gradient-meter">
                      <span className="fp-meter-knob" />
                    </div>

                    <div className="fp-bottom-nav">
                      <span className="active">Path</span>
                      <span>Clock</span>
                      <span>Logs</span>
                      <span>ID</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
