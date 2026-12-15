export default function StoryStrip() {
  const cards = [
    {
      asset: '/assets/inty_clock_in.webp',
      bg: 'var(--primary-soft)',
      title: 'Clock in, take a break, never lose a minute.',
      desc: 'Start your live shift timer with one tap. Even if you swipe up to go Home or close the app, Sprout auto-saves your session and greets you when you return.',
    },
    {
      asset: '/assets/inty_taking_notes.webp',
      bg: 'var(--sky-soft)',
      title: 'Your weekly report practically writes itself.',
      desc: 'Jot down tasks done, lessons learned, and challenges in seconds. Browse past dates with a cute expandable calendar and earn +30 bonus XP every day.',
    },
    {
      asset: '/assets/inty_paperworks.webp',
      bg: 'var(--amber-soft)',
      title: 'No more lost MOA or DTR deadlines.',
      desc: 'Track every OJT document from Todo → Submitted → Approved. Watch Inty celebrate every signed requirement with XP and badges.',
    },
  ];

  return (
    <section className="section" id="features">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">🌿 Built for Real Interns</div>
          <h2 className="section-title">
            OJT tracking shouldn’t feel like extra homework.
          </h2>
          <p className="section-subtitle">
            Instead of messy spreadsheets and forgotten DTRs, Inty keeps your
            hours, journals, and documents cozy, visual, and 100% offline.
          </p>
        </div>

        <div className="story-grid">
          {cards.map((card) => (
            <article key={card.title} className="chunky-card interactive story-card">
              <div
                className="story-mascot-box"
                style={{ background: card.bg }}
              >
                <img
                  src={card.asset}
                  alt={card.title}
                  className="anim-float-slow"
                />
              </div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
