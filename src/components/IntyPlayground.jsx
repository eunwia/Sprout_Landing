import { useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  Coffee,
  FileStack,
  Footprints,
  NotebookPen,
  PartyPopper,
  Sparkles,
} from 'lucide-react';
import { INTY_MODES } from '../data/sproutData';

const MODE_ICONS = {
  walk: Footprints,
  paperwork: FileStack,
  working: Briefcase,
  coffee: Coffee,
  notes: NotebookPen,
  celebrate: PartyPopper,
};

const CONFETTI_COLORS = ['#58CC02', '#FFC800', '#1CB0F6', '#CE82FF', '#FF4B4B'];

export default function IntyPlayground() {
  const [modeId, setModeId] = useState('walk');
  const [posX, setPosX] = useState(50); // percentage 16..84
  const [facingLeft, setFacingLeft] = useState(false);
  const [speech, setSpeech] = useState(INTY_MODES[0].speech);
  const [boinging, setBoinging] = useState(false);
  const [bursts, setBursts] = useState([]);
  const stageRef = useRef(null);
  const pokeIndexRef = useRef(0);

  const mode = INTY_MODES.find((m) => m.id === modeId) ?? INTY_MODES[0];

  // Auto-roaming for Walking and Paperwork Hustle modes
  useEffect(() => {
    if (!mode.roams) {
      setPosX(50);
      setFacingLeft(false);
      return undefined;
    }

    const tick = setInterval(() => {
      setPosX((prev) => {
        const next = prev < 50 ? 74 + Math.random() * 10 : 18 + Math.random() * 12;
        setFacingLeft(next < prev);
        return Math.round(next);
      });
    }, mode.speedMs + 1400);

    return () => clearInterval(tick);
  }, [mode.id, mode.roams, mode.speedMs]);

  const selectMode = (nextMode) => {
    setModeId(nextMode.id);
    setSpeech(nextMode.speech);
    pokeIndexRef.current = 0;
  };

  const spawnBurst = () => {
    const id = Date.now() + Math.random();
    const pieces = Array.from({ length: 10 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 10 + (Math.random() - 0.5) * 0.4;
      const dist = 42 + Math.random() * 44;
      return {
        tx: `${Math.round(Math.cos(angle) * dist)}px`,
        ty: `${Math.round(Math.sin(angle) * dist - 20)}px`,
        rot: `${Math.round((Math.random() - 0.5) * 260)}deg`,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      };
    });
    setBursts((prev) => [...prev, { id, pieces }]);
    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id));
    }, 950);
  };

  const handleStageClick = (e) => {
    if (!stageRef.current || !mode.roams) return;
    const rect = stageRef.current.getBoundingClientRect();
    const clickPct = ((e.clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(14, Math.min(86, Math.round(clickPct)));
    setFacingLeft(clamped < posX);
    setPosX(clamped);
  };

  const handlePokeInty = (e) => {
    e.stopPropagation();
    setBoinging(false);
    requestAnimationFrame(() => setBoinging(true));
    setTimeout(() => setBoinging(false), 580);
    spawnBurst();

    const lines = mode.pokeLines;
    const nextLine = lines[pokeIndexRef.current % lines.length];
    pokeIndexRef.current += 1;
    setSpeech(nextLine);
  };

  return (
    <section className="section" id="inty">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <Sparkles size={15} />
            <span>Meet Inty the Sprout</span>
          </div>
          <h2 className="section-title">
            Your tiny green cheerleader, always in motion.
          </h2>
          <p className="section-subtitle">
            Switch Inty’s mood below, click anywhere on the grass to make Inty
            walk over, or tap Inty directly for a cute reaction!
          </p>
        </div>

        <div className="chunky-card playground-card">
          {/* Mode Switcher */}
          <div className="playground-modes">
            {INTY_MODES.map((m) => {
              const Icon = MODE_ICONS[m.id] ?? Sparkles;
              return (
                <button
                  key={m.id}
                  type="button"
                  className={`mode-pill ${m.id === modeId ? 'active' : ''}`}
                  onClick={() => selectMode(m)}
                >
                  <Icon size={16} />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>

          {/* Animated Stage */}
          <div
            ref={stageRef}
            className="inty-stage"
            onClick={handleStageClick}
            role="button"
            tabIndex={0}
            aria-label="Interactive Inty mascot stage"
          >
            <div className="stage-ground-line" />

            {/* Speech Bubble */}
            <div className="inty-speech">“{speech}”</div>

            {/* Roaming / Animated Actor */}
            <div
              className="inty-actor"
              style={{
                left: `${posX}%`,
                transitionDuration: mode.roams ? `${mode.speedMs}ms` : '450ms',
              }}
              onClick={handlePokeInty}
              title="Tap Inty!"
            >
              <div className="inty-sprite-wrap">
                {/* Flying paper sheets when carrying loads of paperwork */}
                {mode.id === 'paperwork' && (
                  <>
                    <span
                      className="flying-paper"
                      style={{ top: 18, left: 10, animationDelay: '0s' }}
                    />
                    <span
                      className="flying-paper"
                      style={{ top: 44, left: 2, animationDelay: '0.45s' }}
                    />
                    <span
                      className="flying-paper"
                      style={{ top: 26, right: 8, animationDelay: '0.85s' }}
                    />
                  </>
                )}

                {/* Coffee steam wisps */}
                {mode.id === 'coffee' && (
                  <>
                    <span
                      className="steam-wisp"
                      style={{ top: 8, left: 32, animationDelay: '0s' }}
                    >
                      ~
                    </span>
                    <span
                      className="steam-wisp"
                      style={{ top: 2, right: 34, animationDelay: '0.8s' }}
                    >
                      ~
                    </span>
                  </>
                )}

                {/* Floating XP bubbles when working or taking notes */}
                {(mode.id === 'working' || mode.id === 'notes') && (
                  <>
                    <span
                      className="xp-bubble"
                      style={{ top: 6, right: -6, animationDelay: '0s' }}
                    >
                      {mode.id === 'working' ? '+25 XP' : '+30 XP'}
                    </span>
                    <span
                      className="xp-bubble"
                      style={{
                        top: 24,
                        left: -10,
                        animationDelay: '0.85s',
                        background: 'var(--primary)',
                        color: '#fff',
                        borderColor: 'var(--primary-shadow)',
                      }}
                    >
                      {mode.id === 'working' ? '⚡ Focus' : '📝 Logged'}
                    </span>
                  </>
                )}

                {/* Walking dust puffs */}
                {mode.roams && (
                  <>
                    <span
                      className="dust-puff"
                      style={{ left: 26, animationDelay: '0s' }}
                    />
                    <span
                      className="dust-puff"
                      style={{ right: 26, animationDelay: '0.32s' }}
                    />
                  </>
                )}

                {/* Poke Confetti Bursts */}
                {bursts.map((burst) =>
                  burst.pieces.map((p, idx) => (
                    <span
                      key={`${burst.id}-${idx}`}
                      className="confetti-piece"
                      style={{
                        background: p.color,
                        '--tx': p.tx,
                        '--ty': p.ty,
                        '--rot': p.rot,
                      }}
                    />
                  )),
                )}

                {/* Facing wrapper (separated from keyframe transform!) */}
                <div
                  style={{
                    transform: facingLeft ? 'scaleX(-1)' : 'scaleX(1)',
                    transition: 'transform 0.22s ease',
                  }}
                >
                  <img
                    src={mode.asset}
                    alt={`Inty ${mode.label}`}
                    className={`inty-sprite ${
                      boinging ? 'anim-boing' : mode.animClass
                    }`}
                  />
                </div>
              </div>

              <div
                className={`inty-shadow ${
                  mode.roams ? 'anim-shadow-walk' : ''
                }`}
              />
            </div>

            <div className="stage-hint">
              {mode.roams
                ? '✨ Click anywhere to walk Inty • Tap Inty to poke!'
                : '✨ Tap Inty directly for a cute reaction!'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
