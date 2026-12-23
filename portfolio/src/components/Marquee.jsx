import './Marquee.css'

const items = [
  'Content Strategy', 'YouTube Growth', 'Ideation', 'Video Editing', 'Graphic Design',
  'Thumbnails', 'Reels & Shorts', 'Educational', 'Promotional', 'Cinematic', 'Fan Pages',
  'YouTube SEO', 'Creator Management', 'Premiere Pro', 'After Effects', '4 Years Freelance',
  '100M+ Views',
]

export default function Marquee() {
  return (
    <div className="marquee-wrap" aria-hidden="true">
      <div className="marquee-track">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="marquee-item">
            {item} <span className="marquee-dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
