import { useEffect, useState } from 'react';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Coffee,
  IdCard,
  Pause,
  Play,
  Route,
  Square,
  Timer,
} from 'lucide-react';

const TABS = [
  {
    id: 'path',
    title: 'Winding OJT Path',
    desc: '40-hour weekly milestones, rank progress & streak chips.',
    icon: Route,
  },
  {
    id: 'clock',
    title: 'Live Clock In / Out',
    desc: 'Try clicking Clock In & Break right inside the phone!',
    icon: Timer,
  },
  {
    id: 'journal',
    title: 'Daily Journal & Cute Calendar',
    desc: 'Expand the mini calendar & see your daily OJT entries.',
    icon: BookOpen,
  },
  {
    id: 'docs',
    title: 'Requirements Checklist',
    desc: 'Tap any document pill to cycle Todo → Submitted → Approved.',
    icon: ClipboardCheck,
  },
  {
    id: 'profile',
    title: 'Student ID & Sprout Shop',
    desc: 'Customizable Student ID lanyard, Leaf Coins & themes.',
    icon: IdCard,
  },
];

const INITIAL_DOCS = [
  { id: 1, name: 'Endorsement Letter', status: 'Approved' },
  { id: 2, name: 'Memorandum of Agreement (MOA)', status: 'Submitted' },
  { id: 3, name: 'Weekly DTR — Week 5', status: 'Todo' },
  { id: 4, name: 'Supervisor Evaluation', status: 'Todo' },
];

export default function PhoneSnapshots() {
  const [activeTab, setActiveTab] = useState('clock');

  // Interactive mini clock state
  const [clockPhase, setClockPhase] = useState('working'); // idle | working | break
  const [seconds, setSeconds] = useState(5024); // 01:23:44

  // Interactive journal calendar toggle
  const [calendarOpen, setCalendarOpen] = useState(true);
  const [selectedDay, setSelectedDay] = useState(15);

  // Interactive requirements checklist
  const [docs, setDocs] = useState(INITIAL_DOCS);

  useEffect(() => {
    if (clockPhase !== 'working') return undefined;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [clockPhase]);

  const formatTime = (total) => {
    const h = String(Math.floor(total / 3600)).padStart(2, '0');
    const m = String(Math.floor((total % 3600) / 60)).padStart(2, '0');
    const s = String(total % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  const cycleDoc = (docId) => {
    setDocs((prev) =>
      prev.map((d) => {
        if (d.id !== docId) return d;
        const next =
          d.status === 'Todo'
            ? 'Submitted'
            : d.status === 'Submitted'
              ? 'Approved'
              : 'Todo';
        return { ...d, status: next };
      }),
    );
  };

  const statusColor = (st) => {
    if (st === 'Approved')
      return { bg: 'var(--primary-soft)', border: 'var(--primary)', color: 'var(--primary-shadow)' };
    if (st === 'Submitted')
      return { bg: 'var(--sky-soft)', border: 'var(--sky)', color: 'var(--sky-shadow)' };
    return { bg: 'var(--amber-soft)', border: 'var(--amber)', color: 'var(--orange-shadow)' };
  };

  return (
    <section className="section" id="snapshots">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">📱 Interactive App Snapshots</div>
          <h2 className="section-title">Peek inside every screen of Sprout.</h2>
          <p className="section-subtitle">
            Tap any tab on the left — and go ahead, click the buttons inside the
            phone mockup too!
          </p>
        </div>

        <div className="snapshots-layout">
          {/* Left: Screen Selector Tabs */}
          <div className="snapshot-tabs">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`snapshot-tab ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <div className="snapshot-tab-icon">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h4>{tab.title}</h4>
                    <p>{tab.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Interactive Phone Frame */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div className="phone-frame">
              <div className="phone-notch" />
              <div className="phone-screen">
                <div className="phone-status">
                  <span>9:41</span>
                  <span>Sprout v1.0</span>
                </div>

                <div className="phone-body">
                  {/* SCREEN 1: OJT PATH */}
                  {activeTab === 'path' && (
                    <>
                      <div
                        className="chunky-card"
                        style={{ padding: 12, borderRadius: 16 }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 10,
                          }}
                        >
                          <img
                            src="/assets/inty_workstation.webp"
                            alt="Inty Path"
                            style={{ width: 54, height: 54 }}
                          />
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 13, fontWeight: 900 }}>
                              Sapling Rank • 62%
                            </div>
                            <div
                              style={{
                                fontSize: 11,
                                fontWeight: 700,
                                color: 'var(--text-muted)',
                              }}
                            >
                              186 / 300 OJT hours logged
                            </div>
                          </div>
                        </div>
                      </div>

                      {[
                        { week: 'Week 3 • 120h', done: true, align: 'flex-start' },
                        { week: 'Week 4 • 160h', done: true, align: 'flex-end' },
                        { week: 'Week 5 • Active (26/40h)', active: true, align: 'center' },
                        { week: 'Week 6 • 240h', done: false, align: 'flex-start' },
                      ].map((node) => (
                        <div
                          key={node.week}
                          style={{
                            alignSelf: node.align,
                            padding: '10px 14px',
                            borderRadius: 16,
                            fontSize: 12,
                            fontWeight: 900,
                            background: node.active
                              ? 'var(--primary)'
                              : node.done
                                ? 'var(--primary-soft)'
                                : 'var(--surface)',
                            color: node.active
                              ? '#fff'
                              : node.done
                                ? 'var(--primary-shadow)'
                                : 'var(--text-muted)',
                            border: `2px solid ${
                              node.active || node.done
                                ? 'var(--primary)'
                                : 'var(--border)'
                            }`,
                            boxShadow: `0 3px 0 ${
                              node.active || node.done
                                ? 'var(--primary-shadow)'
                                : 'var(--border-dark)'
                            }`,
                          }}
                        >
                          {node.done ? '✓ ' : node.active ? '🌱 ' : '🔒 '}
                          {node.week}
                        </div>
                      ))}
                    </>
                  )}

                  {/* SCREEN 2: INTERACTIVE CLOCK IN / OUT */}
                  {activeTab === 'clock' && (
                    <>
                      <div
                        className="chunky-card"
                        style={{
                          padding: 10,
                          borderRadius: 16,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                        }}
                      >
                        <img
                          src={
                            clockPhase === 'working'
                              ? '/assets/inty_working.webp'
                              : clockPhase === 'break'
                                ? '/assets/inty_coffee_break.webp'
                                : '/assets/inty_clock_in.webp'
                          }
                          alt="Inty clock status"
                          style={{ width: 48, height: 48 }}
                        />
                        <div>
                          <div style={{ fontSize: 12, fontWeight: 900 }}>
                            {clockPhase === 'working'
                              ? 'In the zone!'
                              : clockPhase === 'break'
                                ? 'Coffee break!'
                                : 'Ready to start?'}
                          </div>
                          <div
                            style={{
                              fontSize: 11,
                              color: 'var(--text-muted)',
                              fontWeight: 700,
                            }}
                          >
                            Auto-saved offline to Hive
                          </div>
                        </div>
                      </div>

                      <div
                        className="chunky-card"
                        style={{
                          padding: 16,
                          borderRadius: 18,
                          textAlign: 'center',
                          borderColor:
                            clockPhase === 'working'
                              ? 'var(--primary)'
                              : clockPhase === 'break'
                                ? 'var(--amber)'
                                : 'var(--border)',
                        }}
                      >
                        <img
                          src={
                            clockPhase === 'working'
                              ? '/assets/inty_working.webp'
                              : clockPhase === 'break'
                                ? '/assets/inty_coffee_break.webp'
                                : '/assets/inty_clock_in.webp'
                          }
                          alt="Inty pose"
                          className={
                            clockPhase === 'working'
                              ? 'anim-work'
                              : clockPhase === 'break'
                                ? 'anim-coffee'
                                : ''
                          }
                          style={{
                            width: 96,
                            height: 96,
                            margin: '0 auto 8px',
                          }}
                        />

                        <div
                          style={{
                            fontSize: 30,
                            fontWeight: 900,
                            letterSpacing: 1,
                            color:
                              clockPhase === 'working'
                                ? 'var(--primary)'
                                : clockPhase === 'break'
                                  ? 'var(--orange-shadow)'
                                  : 'var(--text-muted)',
                          }}
                        >
                          {formatTime(seconds)}
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            gap: 8,
                            marginTop: 14,
                            justifyContent: 'center',
                          }}
                        >
                          {clockPhase === 'idle' ? (
                            <button
                              type="button"
                              className="chunky-btn primary sm"
                              style={{ width: '100%' }}
                              onClick={() => {
                                setSeconds(1);
                                setClockPhase('working');
                              }}
                            >
                              <Play size={14} /> CLOCK IN
                            </button>
                          ) : (
                            <>
                              <button
                                type="button"
                                className="chunky-btn amber sm"
                                onClick={() =>
                                  setClockPhase(
                                    clockPhase === 'working'
                                      ? 'break'
                                      : 'working',
                                  )
                                }
                              >
                                {clockPhase === 'working' ? (
                                  <>
                                    <Coffee size={14} /> BREAK
                                  </>
                                ) : (
                                  <>
                                    <Pause size={14} /> RESUME
                                  </>
                                )}
                              </button>
                              <button
                                type="button"
                                className="chunky-btn outline sm"
                                onClick={() => {
                                  setClockPhase('idle');
                                  setSeconds(0);
                                }}
                              >
                                <Square size={13} /> OUT
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </>
                  )}

                  {/* SCREEN 3: DAILY JOURNAL & CUTE CALENDAR */}
                  {activeTab === 'journal' && (
                    <>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <span style={{ fontSize: 13, fontWeight: 900 }}>
                          🌱 December 2026
                        </span>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button
                            type="button"
                            className="chunky-btn outline sm"
                            style={{ padding: '4px 8px' }}
                            onClick={() => setCalendarOpen((v) => !v)}
                            title="Toggle cute calendar"
                          >
                            <Calendar size={14} color="#58CC02" />
                          </button>
                          <span
                            className="chunky-btn primary sm"
                            style={{ padding: '4px 9px' }}
                          >
                            +
                          </span>
                        </div>
                      </div>

                      {calendarOpen ? (
                        <div
                          className="chunky-card"
                          style={{ padding: 10, borderRadius: 16 }}
                        >
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: 'repeat(7, 1fr)',
                              gap: 4,
                              textAlign: 'center',
                              fontSize: 10,
                              fontWeight: 900,
                            }}
                          >
                            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                              <span key={i} style={{ color: 'var(--text-muted)' }}>
                                {d}
                              </span>
                            ))}
                            {[10, 11, 12, 13, 14, 15, 16].map((day) => {
                              const logged = [11, 12, 14, 15].includes(day);
                              const sel = selectedDay === day;
                              return (
                                <button
                                  key={day}
                                  type="button"
                                  onClick={() => setSelectedDay(day)}
                                  style={{
                                    border: `1.5px solid ${
                                      sel
                                        ? 'var(--primary-shadow)'
                                        : logged
                                          ? 'var(--primary)'
                                          : 'transparent'
                                    }`,
                                    background: sel
                                      ? 'var(--primary)'
                                      : logged
                                        ? 'var(--primary-soft)'
                                        : 'transparent',
                                    color: sel ? '#fff' : 'var(--text)',
                                    borderRadius: 8,
                                    padding: '5px 0',
                                    fontWeight: 900,
                                    fontSize: 11,
                                    cursor: 'pointer',
                                  }}
                                >
                                  {day}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ) : (
                        <div
                          style={{
                            display: 'flex',
                            gap: 6,
                            justifyContent: 'space-between',
                          }}
                        >
                          {[12, 13, 14, 15].map((day) => (
                            <button
                              key={day}
                              type="button"
                              onClick={() => setSelectedDay(day)}
                              style={{
                                flex: 1,
                                padding: '6px 0',
                                borderRadius: 12,
                                border: '2px solid var(--primary)',
                                background:
                                  selectedDay === day
                                    ? 'var(--primary)'
                                    : 'var(--primary-soft)',
                                color:
                                  selectedDay === day
                                    ? '#fff'
                                    : 'var(--text)',
                                fontWeight: 900,
                                cursor: 'pointer',
                              }}
                            >
                              {day}
                            </button>
                          ))}
                        </div>
                      )}

                      <div
                        className="chunky-card"
                        style={{ padding: 12, borderRadius: 16 }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginBottom: 6,
                          }}
                        >
                          <span
                            style={{
                              fontSize: 11,
                              fontWeight: 900,
                              color: 'var(--primary-shadow)',
                              background: 'var(--primary-soft)',
                              padding: '2px 8px',
                              borderRadius: 8,
                            }}
                          >
                            8.0h • Dec {selectedDay}
                          </span>
                          <span
                            style={{
                              fontSize: 11,
                              fontWeight: 900,
                              color: 'var(--orange-shadow)',
                            }}
                          >
                            +230 XP
                          </span>
                        </div>
                        <div style={{ fontSize: 12, fontWeight: 800 }}>
                          Built responsive UI cards & paired with senior dev!
                        </div>
                        <div
                          style={{
                            fontSize: 11,
                            color: 'var(--text-muted)',
                            marginTop: 4,
                            fontWeight: 700,
                          }}
                        >
                          Swipe left to delete • Tap icons to edit
                        </div>
                      </div>
                    </>
                  )}

                  {/* SCREEN 4: REQUIREMENTS CHECKLIST */}
                  {activeTab === 'docs' && (
                    <>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                          marginBottom: 4,
                        }}
                      >
                        <img
                          src="/assets/inty_paperworks.webp"
                          alt="Inty paperworks"
                          style={{ width: 48, height: 48 }}
                        />
                        <div style={{ fontSize: 12, fontWeight: 900 }}>
                          Tap any item to update status!
                        </div>
                      </div>

                      {docs.map((doc) => {
                        const st = statusColor(doc.status);
                        return (
                          <button
                            key={doc.id}
                            type="button"
                            onClick={() => cycleDoc(doc.id)}
                            className="chunky-card"
                            style={{
                              padding: '10px 12px',
                              borderRadius: 14,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: 8,
                              cursor: 'pointer',
                              textAlign: 'left',
                            }}
                          >
                            <span
                              style={{
                                fontSize: 12,
                                fontWeight: 800,
                                color: 'var(--text)',
                              }}
                            >
                              {doc.name}
                            </span>
                            <span
                              style={{
                                fontSize: 10,
                                fontWeight: 900,
                                padding: '3px 8px',
                                borderRadius: 8,
                                background: st.bg,
                                border: `1.5px solid ${st.border}`,
                                color: st.color,
                                flexShrink: 0,
                              }}
                            >
                              {doc.status}
                            </span>
                          </button>
                        );
                      })}
                    </>
                  )}

                  {/* SCREEN 5: STUDENT ID & SHOP */}
                  {activeTab === 'profile' && (
                    <>
                      <div
                        className="chunky-card"
                        style={{
                          padding: 14,
                          borderRadius: 18,
                          background:
                            'linear-gradient(135deg, var(--primary-soft), var(--sky-soft))',
                          borderColor: 'var(--primary)',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 12,
                          }}
                        >
                          <img
                            src="/assets/inty_id.webp"
                            alt="Student ID Inty"
                            style={{ width: 64, height: 64 }}
                          />
                          <div>
                            <div
                              style={{
                                fontSize: 10,
                                fontWeight: 900,
                                color: 'var(--primary-shadow)',
                              }}
                            >
                              STUDENT INTERN ID
                            </div>
                            <div style={{ fontSize: 15, fontWeight: 900 }}>
                              Alex Rivera
                            </div>
                            <div
                              style={{
                                fontSize: 11,
                                fontWeight: 700,
                                color: 'var(--text-muted)',
                              }}
                            >
                              BS Computer Science • 300h
                            </div>
                          </div>
                        </div>
                      </div>

                      <div
                        className="chunky-card"
                        style={{ padding: 12, borderRadius: 16 }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: 8,
                          }}
                        >
                          <span style={{ fontSize: 12, fontWeight: 900 }}>
                            🛍️ Sprout Shop
                          </span>
                          <span
                            style={{
                              fontSize: 11,
                              fontWeight: 900,
                              color: 'var(--primary-shadow)',
                            }}
                          >
                            🍃 248 Coins
                          </span>
                        </div>
                        <div style={{ display: 'flex', gap: 6 }}>
                          {['Streak Freeze', 'Mint Theme', 'Gold ID'].map(
                            (item) => (
                              <span
                                key={item}
                                style={{
                                  flex: 1,
                                  textAlign: 'center',
                                  fontSize: 10,
                                  fontWeight: 900,
                                  padding: '7px 4px',
                                  borderRadius: 10,
                                  background: 'var(--bg)',
                                  border: '1.5px solid var(--border)',
                                }}
                              >
                                <CheckCircle2
                                  size={12}
                                  color="#58CC02"
                                  style={{ margin: '0 auto 2px' }}
                                />
                                {item}
                              </span>
                            ),
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <div className="phone-nav">
                  <div
                    className={`phone-nav-item ${activeTab === 'path' ? 'active' : ''}`}
                  >
                    🌱 Path
                  </div>
                  <div
                    className={`phone-nav-item ${
                      activeTab === 'clock' || activeTab === 'journal'
                        ? 'active'
                        : ''
                    }`}
                  >
                    ⏱️ Log
                  </div>
                  <div
                    className={`phone-nav-item ${activeTab === 'docs' ? 'active' : ''}`}
                  >
                    📋 Docs
                  </div>
                  <div
                    className={`phone-nav-item ${activeTab === 'profile' ? 'active' : ''}`}
                  >
                    🪪 Profile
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
