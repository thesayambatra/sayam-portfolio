import './Tools.css'

// Official logos, stored locally in public/logos (sourced from Wikimedia Commons and Simple Icons).
const tools = [
  { name: 'Premiere Pro', logo: '/logos/premiere.png' },
  { name: 'After Effects', logo: '/logos/aftereffects.png' },
  { name: 'Adobe Creative Suite', logo: '/logos/creativecloud.svg' },
  { name: 'YouTube Studio', logo: '/logos/youtube.svg' },
  { name: 'Google Analytics', logo: '/logos/googleanalytics.svg' },
  { name: 'Google Ads', logo: '/logos/googleads.svg' },
  { name: 'Meta Ads Manager', logo: '/logos/meta.svg' },
  { name: 'ChatGPT', logo: '/logos/chatgpt.svg' },
  { name: 'Gemini', logo: '/logos/gemini.svg' },
  { name: 'GitHub Copilot', logo: '/logos/copilot.svg' },
  { name: 'Power BI', logo: '/logos/powerbi.svg' },
  { name: 'Python', logo: '/logos/python.svg' },
  { name: 'SQL', logo: '/logos/sql.svg' },
  { name: 'Excel', logo: '/logos/excel.svg' },
  { name: 'Instagram', logo: '/logos/instagram.svg' },
  { name: 'Canva', logo: '/logos/canva.svg', wide: true },
]

export default function Tools() {
  return (
    <section id="tools" style={{ background: 'var(--bg2)' }}>
      <div className="container">
        <h2 className="section-title">Tools & <span>Software</span></h2>
        <div className="tools-grid">
          {tools.map((t) => (
            <div key={t.name} className="tool-card">
              <img
                className={`tool-logo${t.wide ? ' tool-logo-wide' : ''}`}
                src={t.logo}
                alt=""
                width="44"
                height="44"
                loading="lazy"
              />
              <span className="tool-name">{t.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
