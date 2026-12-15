import { useState } from 'react';
import { Sparkles, X, Heart } from 'lucide-react';

const CONFETTI_COLORS = ['#58CC02', '#FFC800', '#1CB0F6', '#CE82FF', '#FF4B4B'];

export default function DownloadModal({ open, onClose }) {
  const [cheers, setCheers] = useState(0);
  const [bursts, setBursts] = useState([]);

  if (!open) return null;

  const handleCheer = () => {
    setCheers((c) => c + 1);
    const id = Date.now() + Math.random();
    const pieces = Array.from({ length: 12 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 12;
      const dist = 55 + Math.random() * 45;
      return {
        tx: `${Math.round(Math.cos(angle) * dist)}px`,
        ty: `${Math.round(Math.sin(angle) * dist - 18)}px`,
        rot: `${Math.round((Math.random() - 0.5) * 300)}deg`,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      };
    });
    setBursts((prev) => [...prev, { id, pieces }]);
    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id));
    }, 950);
  };

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-modal-title"
    >
      <div
        className="chunky-card modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="icon-btn"
          onClick={onClose}
          aria-label="Close modal"
          style={{
            position: 'absolute',
            top: 14,
            right: 14,
            width: 36,
            height: 36,
          }}
        >
          <X size={18} />
        </button>

        <div
          style={{
            position: 'relative',
            display: 'inline-flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 10,
          }}
        >
          <img
            src={
              cheers > 0
                ? '/assets/inty_milestone_achieved.webp'
                : '/assets/inty_working.webp'
            }
            alt="Inty polishing Sprout"
            className={cheers > 0 ? 'anim-celebrate' : 'anim-work'}
            style={{ width: 124, height: 124, objectFit: 'contain' }}
          />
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
        </div>

        <div
          className="section-badge"
          style={{ marginBottom: 10 }}
        >
          <Sparkles size={14} />
          <span>95% Polish Complete</span>
        </div>

        <h3
          id="download-modal-title"
          style={{ margin: '0 0 8px', fontSize: 23, fontWeight: 900 }}
        >
          Inty is still finalizing the details!
        </h3>

        <p
          style={{
            margin: '0 0 20px',
            fontSize: 14.5,
            fontWeight: 700,
            color: 'var(--text-muted)',
          }}
        >
          Sprout isn’t publicly deployed just yet while we wrap up a few minor
          finishing touches. Please come back soon for the finished Android APK
          release!
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button
            type="button"
            className="chunky-btn primary"
            onClick={handleCheer}
          >
            <Heart size={17} />
            <span>
              {cheers === 0
                ? 'Cheer Inty On!'
                : `Cheered Inty ${cheers} ${cheers === 1 ? 'time' : 'times'}! 🌱`}
            </span>
          </button>

          <button
            type="button"
            className="chunky-btn outline"
            onClick={onClose}
          >
            Got it, I’ll check back soon!
          </button>
        </div>
      </div>
    </div>
  );
}
