import './Services.css'

const services = [
  {
    title: 'Video Editing',
    color: 'purple',
    featured: true,
    points: [
      'Educational, promotional, cinematic and fan-page edits',
      'Short-form: Reels, Shorts, TikTok. Long-form YouTube',
      'Motion graphics and After Effects',
      'Colour grading, sound design and audio sync',
    ],
  },
  {
    title: 'Graphic Design',
    color: 'orange',
    points: ['Thumbnails that earn the click', 'Posters and social creatives', 'Festival and promo graphics', 'Digital catalogues'],
  },
  {
    title: 'YouTube Channel Growth',
    color: 'red',
    points: ['SEO-optimised titles & descriptions', 'Thumbnail strategy', 'Analytics-driven decisions', 'Trend research & content calendar'],
  },
  {
    title: 'Content Strategy',
    color: 'green',
    points: ['Niche & audience research', 'Content formats & ideation', 'Publishing schedules', 'Engagement & retention tactics'],
  },
  {
    title: 'Brand Building',
    color: 'orange',
    points: ['Social media presence setup', 'AI-generated brand videos', 'Event shoots and coverage', 'Consistent visual identity'],
  },
  {
    title: 'Analytics & Reporting',
    color: 'purple',
    points: ['YouTube Studio deep-dives', 'CTR, watch time & retention', 'Power BI dashboards', 'Monthly performance reports'],
  },
  {
    title: 'Creator Management',
    color: 'green',
    points: ['End-to-end channel management', 'Educator & creator collaboration', 'Team coordination & intern management', 'Multi-platform growth'],
  },
]

export default function Services() {
  return (
    <section id="services" style={{ background: 'var(--bg2)' }}>
      <div className="container">
        <h2 className="section-title">What I <span>Offer</span></h2>
        <p className="services-sub">Content, editing, design and growth, handled end to end.</p>
        <div className="services-grid">
          {services.map((s, i) => (
            <div key={s.title} className={`service-card service-${s.color} ${s.featured ? 'service-featured' : ''}`}>
              <div className="service-top">
                <span className="service-icon">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="service-title">{s.title}</h3>
              </div>
              <ul className="service-points">
                {s.points.map((p, j) => <li key={j}>{p}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
