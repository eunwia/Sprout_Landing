import { useState } from 'react';
import { Check, Clock, Heart, NotebookPen } from 'lucide-react';

const WEEKLY_BARS = [
  { day: 'M', date: '23', hrs: 8.0, pct: 95 },
  { day: 'T', date: '24', hrs: 7.5, pct: 88 },
  { day: 'W', date: '25', hrs: 8.0, pct: 95 },
  { day: 'T', date: '26', hrs: 7.0, pct: 80 },
  { day: 'F', date: '27', hrs: 8.0, pct: 95, active: true },
  { day: 'S', date: '28', hrs: 0, pct: 10 },
  { day: 'S', date: '29', hrs: 0, pct: 10 },
];

export default function StoryStrip() {
  const [shiftHour, setShiftHour] = useState(8);
  const [journalSaved, setJournalSaved] = useState(true);

  const formatShiftHour = (h) => {
    const suffix = h >= 12 ? 'PM' : 'AM';
    const hour12 = h % 12 === 0 ? 12 : h % 12;
    return `${String(hour12).padStart(2, '0')}:00 ${suffix}`;
  };

  return (
    <section className="bento-section" id="features">
      <div className="container">
        <div className="bento-grid">
          {/* TOP-LEFT WIDE CARD (2 cols) */}
          <article className="bento-card bento-wide">
            <div className="bento-copy">
              <h2 className="bento-title">Closed the app mid-shift? Still saved.</h2>
              <p className="bento-desc">
                Swipe up, switch apps, or lose signal — Sprout auto-saves every
                second locally and picks up right where you left off.
              </p>
            </div>

            <div className="bento-chat-stage">
              <div className="chat-stack">
                <div className="chat-bubble-user">
                  I accidentally closed the app mid-shift
                </div>
                <div className="chat-bubble-inty">
                  Gotcha! Your <strong>04:12:08</strong> shift is safe and
                  waiting whenever you’re ready to resume.
                </div>
              </div>

              <div className="widget-mascot-wrap">
                <img
                  src="/assets/inty_clock_in.webp"
                  alt="Inty checking shift timer"
                  className="mascot-perched anim-float-slow"
                />
                <div className="ui-widget">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      fontSize: 13.5,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 7,
                        fontWeight: 700,
                      }}
                    >
                      <span
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: 8,
                          background: 'var(--sky-soft)',
                          color: 'var(--sky)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Clock size={14} />
                      </span>
                      <span>Morning Shift</span>
                      <span style={{ color: 'var(--text-subtle)', fontWeight: 500 }}>
                        4h 12m
                      </span>
                    </div>
                    <span style={{ color: 'var(--sky)', fontWeight: 700 }}>
                      +105 XP
                    </span>
                  </div>

                  <div className="progress-bar-track">
                    <div className="progress-bar-fill" style={{ width: '54%' }} />
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                    }}
                  >
                    <span
                      style={{
                        fontSize: 12.5,
                        color: 'var(--text-muted)',
                        fontWeight: 500,
                      }}
                    >
                      Logged today
                    </span>
                    <span
                      style={{
                        fontSize: 17,
                        fontWeight: 800,
                        letterSpacing: '-0.02em',
                      }}
                    >
                      4.2 hrs
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* RIGHT TALL CARD (1 col, 2 rows) */}
          <article className="bento-card bento-tall">
            <div className="bento-copy">
              <h2 className="bento-title">Knows what real progress looks like.</h2>
              <p className="bento-desc">
                Short week because of exams? No stress. Sprout draws one clear
                line to your 300-hour goal, and Inty always starts with what you
                finished.
              </p>
            </div>

            <div className="bento-charts-stack">
              {/* Hours Trend Micro-Widget */}
              <div className="ui-widget">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    marginBottom: 10,
                  }}
                >
                  <span
                    style={{
                      fontSize: 12.5,
                      fontWeight: 600,
                      color: 'var(--text-muted)',
                    }}
                  >
                    OJT hours trend
                  </span>
                  <span
                    style={{
                      fontSize: 18,
                      fontWeight: 800,
                      letterSpacing: '-0.03em',
                    }}
                  >
                    186.5 hrs
                  </span>
                </div>

                {/* Clean Apple-style SVG projection chart */}
                <svg
                  viewBox="0 0 240 84"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  aria-label="OJT progress trend chart"
                >
                  <defs>
                    <linearGradient id="sproutTrendFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#007aff" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#007aff" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <line
                    x1="8"
                    y1="66"
                    x2="232"
                    y2="66"
                    stroke="var(--border-strong)"
                    strokeWidth="1"
                  />
                  <path
                    d="M 10 62 C 55 56, 95 44, 132 34 L 132 66 L 10 66 Z"
                    fill="url(#sproutTrendFill)"
                  />
                  <path
                    d="M 10 62 C 55 56, 95 44, 132 34"
                    fill="none"
                    stroke="#007aff"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 132 34 C 168 24, 198 18, 224 14"
                    fill="none"
                    stroke="#007aff"
                    strokeWidth="2"
                    strokeDasharray="3.5 4"
                    strokeLinecap="round"
                  />
                  <circle cx="132" cy="34" r="4.5" fill="#ffffff" stroke="#007aff" strokeWidth="2.5" />
                  <circle cx="224" cy="14" r="3.5" fill="#ffffff" stroke="#007aff" strokeWidth="2" />
                  <rect x="102" y="10" width="60" height="17" rx="8.5" fill="#1d1d1f" />
                  <text
                    x="132"
                    y="21.5"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="9"
                    fontWeight="700"
                  >
                    186.5 hrs
                  </text>
                  <text
                    x="224"
                    y="30"
                    textAnchor="end"
                    fill="var(--text-muted)"
                    fontSize="9"
                    fontWeight="600"
                  >
                    300 hrs
                  </text>
                </svg>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 11,
                    fontWeight: 500,
                    color: 'var(--text-subtle)',
                    marginTop: 4,
                  }}
                >
                  <span>Wk 1</span>
                  <span>Today</span>
                  <span>Goal</span>
                </div>
              </div>

              {/* Weekly Hours Balance Micro-Widget with Perched Inty */}
              <div style={{ position: 'relative', paddingTop: 22 }}>
                <img
                  src="/assets/inty_milestone_achieved.webp"
                  alt="Inty celebrating progress"
                  className="anim-float"
                  style={{
                    position: 'absolute',
                    top: -26,
                    right: 6,
                    width: 84,
                    height: 84,
                    objectFit: 'contain',
                    zIndex: 4,
                    filter: 'drop-shadow(0 8px 12px rgba(0,0,0,0.12))',
                    pointerEvents: 'none',
                  }}
                />

                <div className="ui-widget">
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      marginBottom: 8,
                    }}
                  >
                    Weekly hours logged
                  </div>

                  <div
                    style={{
                      display: 'inline-block',
                      background: 'var(--primary-soft)',
                      color: 'var(--primary-shadow)',
                      fontSize: 12,
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: 999,
                      marginBottom: 14,
                    }}
                  >
                    38.5 hrs this week
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(7, 1fr)',
                      gap: 6,
                      alignItems: 'end',
                      height: 68,
                    }}
                  >
                    {WEEKLY_BARS.map((b) => (
                      <div
                        key={b.date}
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          height: '100%',
                          justifyContent: 'flex-end',
                          gap: 4,
                        }}
                      >
                        <div
                          style={{
                            width: '100%',
                            height: `${b.pct}%`,
                            borderRadius: 6,
                            background:
                              b.hrs > 0 ? 'var(--primary)' : 'var(--bg-soft)',
                            opacity: b.active ? 1 : 0.82,
                          }}
                        />
                      </div>
                    ))}
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(7, 1fr)',
                      gap: 6,
                      marginTop: 8,
                      textAlign: 'center',
                      fontSize: 10.5,
                      color: 'var(--text-subtle)',
                      fontWeight: 600,
                    }}
                  >
                    {WEEKLY_BARS.map((b) => (
                      <div
                        key={b.date}
                        style={{
                          background: b.active ? 'var(--bg-soft)' : 'transparent',
                          color: b.active ? 'var(--text)' : 'var(--text-subtle)',
                          borderRadius: 8,
                          padding: '3px 0',
                        }}
                      >
                        <div>{b.day}</div>
                        <div style={{ fontWeight: b.active ? 800 : 500 }}>
                          {b.date}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* BOTTOM-LEFT CARD (1 col, mint wash) */}
          <article className="bento-card bento-mint">
            <div className="bento-copy">
              <h2 className="bento-title">Your shift starts when you say so.</h2>
              <p className="bento-desc">
                Morning office, afternoon lab, or flexible hybrid hours — set
                your own start time. Streaks and reminders follow.
              </p>
            </div>

            <div className="bento-slider-stage">
              <img
                src="/assets/inty_stand_still.webp"
                alt="Inty standing ready"
                className="mascot-peeking-left anim-float-slow"
              />

              <div className="ui-widget" style={{ padding: '14px 16px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: 12.5,
                    fontWeight: 600,
                  }}
                >
                  <span>My shift starts at</span>
                  <span
                    style={{
                      background: 'var(--sky-soft)',
                      color: 'var(--sky)',
                      padding: '3px 9px',
                      borderRadius: 8,
                      fontWeight: 700,
                      fontSize: 12,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {formatShiftHour(shiftHour)}
                  </span>
                </div>

                <input
                  type="range"
                  min={6}
                  max={14}
                  value={shiftHour}
                  onChange={(e) => setShiftHour(Number(e.target.value))}
                  aria-label="Shift start time"
                  className="keynote-range"
                />

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 11,
                    color: 'var(--text-subtle)',
                    fontWeight: 500,
                  }}
                >
                  <span>6 AM</span>
                  <span>10 AM</span>
                  <span>2 PM</span>
                </div>
              </div>
            </div>
          </article>

          {/* BOTTOM-MIDDLE CARD (1 col, blush wash) */}
          <article className="bento-card bento-blush">
            <div className="bento-copy">
              <h2 className="bento-title">Same daily log? One tap.</h2>
              <p className="bento-desc">
                Jot two quick bullet points before clocking out. Browse any past
                day on your calendar and earn +30 bonus XP.
              </p>
            </div>

            <div className="bento-saved-stage">
              <button
                type="button"
                className="saved-green-pill"
                onClick={() => setJournalSaved((v) => !v)}
              >
                <Check size={14} strokeWidth={3} />
                <span>{journalSaved ? 'Journal saved!' : 'Tap to save log'}</span>
              </button>

              <div style={{ position: 'relative', width: '100%' }}>
                <img
                  src="/assets/inty_taking_notes.webp"
                  alt="Inty taking notes"
                  className="mascot-peeking-right anim-float-slow"
                />

                <div
                  className="ui-widget"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    padding: '13px 15px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 12,
                        background: 'var(--primary-soft)',
                        color: 'var(--primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <NotebookPen size={18} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: 13.5,
                          fontWeight: 700,
                          lineHeight: 1.25,
                        }}
                      >
                        UI polish &amp; API sync
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: 'var(--text-muted)',
                          marginTop: 2,
                        }}
                      >
                        8.0 hrs · +30 XP
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setJournalSaved((v) => !v)}
                    aria-label="Favorite journal template"
                    style={{
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 4,
                      display: 'inline-flex',
                    }}
                  >
                    <Heart
                      size={18}
                      color={journalSaved ? '#ff3b30' : 'var(--text-subtle)'}
                      fill={journalSaved ? '#ff3b30' : 'none'}
                    />
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
