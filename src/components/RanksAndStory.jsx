import { Award, Leaf, Sparkles, Sprout, Trees } from 'lucide-react';
import { BADGES, RANKS } from '../data/sproutData';

const RANK_ICONS = [Sprout, Leaf, Trees, Sparkles];

export default function RanksAndStory() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">Grow As You Go</div>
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

        {/* Editorial Personal Story Card */}
        <div className="keynote-card founder-card">
          <img
            src="/assets/inty_searching.webp"
            alt="Inty smiling"
            className="anim-float-slow"
            style={{ width: 118, height: 118, objectFit: 'contain' }}
          />
          <div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: 'var(--primary)',
                letterSpacing: '0.06em',
                marginBottom: 8,
              }}
            >
              WHY WE BUILT SPROUT
            </div>
            <h3
              style={{
                margin: '0 0 10px',
                fontSize: 'clamp(21px, 2.5vw, 26px)',
                fontWeight: 800,
                lineHeight: 1.2,
              }}
            >
              “I just wanted an OJT tracker that didn’t feel like a chore.”
            </h3>
            <p
              style={{
                margin: 0,
                fontSize: 15.5,
                lineHeight: 1.6,
                color: 'var(--text-muted)',
              }}
            >
              Keeping track of 300+ internship hours, daily logs, and signed
              paperwork across scattered notebooks and spreadsheets is
              exhausting. Sprout was built to be a calm, offline pocket buddy
              that celebrates every shift with you — all the way to your final
              hour.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
