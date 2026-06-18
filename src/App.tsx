import { useState } from 'react';

const pillars = [
  {
    title: 'Design system',
    description: 'Reusable tokens and components keep the UI consistent and easy to extend.',
    accent: '#7dd3fc, #67e8f9, #5eead4',
  },
  {
    title: 'Fast feedback',
    description: 'Vite gives you instant reloads so changes are visible almost immediately.',
    accent: '#fde68a, #fdba74, #fda4af',
  },
  {
    title: 'Type safety',
    description: 'TypeScript helps catch mistakes early and makes refactors much safer.',
    accent: '#d9f99d, #86efac, #67e8f9',
  },
];

const stats = [
  { value: '01', label: 'Starter project' },
  { value: '03', label: 'Core building blocks' },
  { value: '100%', label: 'Ready to expand' },
];

const activity = [
  'Hero section with a clear call to action',
  'Feature cards with a deliberate visual hierarchy',
  'Responsive layout that works on mobile and desktop',
];

export default function App() {
  const [activePillar, setActivePillar] = useState(0);

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">Sample frontend project</p>
          <h1>Ship a polished React interface from a clean starting point.</h1>
          <p className="lead">
            This scaffold gives you a modern Vite setup, a strong visual direction, and a compact
            component structure you can expand without fighting boilerplate.
          </p>

          <div className="hero-actions">
            <a className="primary-action" href="#highlights">
              Explore highlights
            </a>
            <a className="secondary-action" href="#overview">
              View overview
            </a>
          </div>

          <div className="stats-row" aria-label="Project stats">
            {stats.map((stat) => (
              <article key={stat.label} className="stat-card">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </article>
            ))}
          </div>
        </div>

        <aside className="signal-board" id="overview" aria-label="Project overview">
          <div className="signal-badge">Live sample</div>
          <div className="signal-window">
            <div className="signal-header">
              <span />
              <span />
              <span />
            </div>
            <div className="signal-body">
              <p className="signal-title">Frontend foundation</p>
              <ul>
                {activity.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </section>

      <section className="content-grid" id="highlights">
        <div className="section-heading">
          <p className="eyebrow">Highlights</p>
          <h2>Designed to feel intentional, not generic.</h2>
        </div>

        <div className="pillars" role="list" aria-label="Feature pillars">
          {pillars.map((pillar, index) => (
            <button
              key={pillar.title}
              type="button"
              className={`pillar-card ${activePillar === index ? 'is-active' : ''}`}
              onClick={() => setActivePillar(index)}
              aria-pressed={activePillar === index}
            >
              <span className="pillar-accent" style={{ backgroundImage: `linear-gradient(90deg, ${pillar.accent})` }} />
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </button>
          ))}
        </div>

        <article className="spotlight-card">
          <p className="eyebrow">Spotlight</p>
          <h3>{pillars[activePillar].title}</h3>
          <p>{pillars[activePillar].description}</p>
        </article>
      </section>
    </main>
  );
}