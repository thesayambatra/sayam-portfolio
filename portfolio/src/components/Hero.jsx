import './Hero.css'

const whatIDo = [
  { n: '01', title: 'Video Editing', text: 'Reels, shorts, long-form and promos', href: '#editing' },
  { n: '02', title: 'Graphic Design', text: 'Thumbnails, posters, social creatives', href: '#services' },
  { n: '03', title: 'YouTube Growth', text: 'Ideation, SEO, packaging, analytics', href: '#growth' },
  { n: '04', title: 'Content Strategy', text: 'Planning, calendars, creator management', href: '#services' },
]

const stats = [
  { num: '4yrs', label: 'Freelance in content & editing' },
  { num: '100M+', label: 'Cumulative views' },
  { num: '10+', label: 'Channels managed' },
  { num: '40M+', label: 'Views in one month' },
]

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-top">
        <div className="container hero-grid">
          <div className="hero-text">
            <span className="label hero-label">
              Content Specialist · Video Editor · Graphic Designer · YouTube Growth Strategist
            </span>

            <h1 className="hero-title">
              <span className="sr-only">Sayam Batra, content specialist, video editor, graphic designer and YouTube growth strategist. </span>
              Content that grows.
            </h1>

            <p className="hero-copy">
              Hi, I'm <strong>Sayam Batra</strong>. I plan, edit, design and grow content for creators,
              educators and brands. Four years freelancing, 10+ YouTube channels managed, 100M+ views.
            </p>

            <div className="hero-actions">
              <a href="#editing" className="btn-primary">See my work</a>
              <a href="#contact" className="btn-secondary">Let's talk</a>
            </div>
          </div>

          <div className="hero-photo-wrap">
            <img
              className="hero-photo"
              src="/profile-1.png"
              alt="Sayam Batra, content specialist and video editor"
              width="1145"
              height="1374"
              fetchpriority="high"
            />
          </div>
        </div>
      </div>

      <div className="container hero-bottom">
        <ul className="hero-do" aria-label="What I do">
          {whatIDo.map((d) => (
            <li key={d.n}>
              <a href={d.href}>
                <span className="do-n">{d.n}</span>
                <b>{d.title}</b>
                <small>{d.text}</small>
                <span className="do-arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>

        <dl className="hero-stats">
          {stats.map((s) => (
            <div key={s.label} className="hero-stat">
              <dt>{s.label}</dt>
              <dd>{s.num}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
