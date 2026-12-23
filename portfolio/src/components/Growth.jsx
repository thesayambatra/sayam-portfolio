import './Growth.css'

const steps = [
  {
    n: '01',
    title: 'Research',
    tag: 'Know the audience',
    points: ['Niche and audience study', 'Competitor and trend research', 'What people already search and watch'],
  },
  {
    n: '02',
    title: 'Ideation',
    tag: 'Find the angle',
    points: ['Topic angles, formats and hooks', 'Educator and creator brainstorms', 'Every idea scored before it is made'],
  },
  {
    n: '03',
    title: 'Packaging',
    tag: 'Earn the click',
    points: ['Titles built for search and curiosity', 'Thumbnail strategy and design', 'A first 30 seconds that holds'],
  },
  {
    n: '04',
    title: 'Edit & Publish',
    tag: 'Hold the watch time',
    points: ['Premiere Pro and After Effects edits', 'SEO descriptions, captions, tags', 'A content calendar and fixed schedule'],
  },
  {
    n: '05',
    title: 'Analyse',
    tag: 'Do more of what works',
    points: ['CTR, watch time and retention in YouTube Studio', 'Find what broke out and why', 'Repeat winners, retire misses'],
  },
]

const scorecard = [
  ['Hook', 'Does the first line make someone stay?'],
  ['Audience fit', 'Is it for the people already watching?'],
  ['Demand', 'Are people searching or trending on it?'],
  ['Retention', 'Can the edit keep them to the end?'],
  ['Repeatable', 'Can it become a series, not a one-off?'],
]

const proof = [
  ['100M+', 'Cumulative views across managed platforms'],
  ['40M+', 'Views in one month (July 2026, Unacademy JEE)'],
  ['10+', 'YouTube channels managed at once'],
]

export default function Growth() {
  return (
    <section id="growth" className="growth">
      <div className="container">
        <div className="growth-head">
          <div>
            <div className="growth-eyebrow">YouTube growth</div>
            <h2 className="growth-title">
              Ideas that<br /><span>get watched</span>
            </h2>
          </div>
          <p className="growth-lede">
            Editing is half the job. The other half is deciding what to make and how to package it.
            This is the process behind the channels I have grown.
          </p>
        </div>

        <ol className="growth-steps" aria-label="Growth process">
          {steps.map((s) => (
            <li key={s.n} className="growth-step">
              <span className="growth-num">{s.n}</span>
              <h3>{s.title}</h3>
              <p className="growth-tag">{s.tag}</p>
              <ul>
                {s.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </li>
          ))}
        </ol>

        <div className="growth-lower">
          <div className="growth-score">
            <h3>The idea scorecard</h3>
            <p>Before an idea goes to edit, it gets checked against five questions.</p>
            <ul>
              {scorecard.map(([k, v], i) => (
                <li key={k}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <b>{k}</b>
                  <em>{v}</em>
                </li>
              ))}
            </ul>
          </div>

          <dl className="growth-proof">
            {proof.map(([num, label]) => (
              <div key={num}>
                <dd>{num}</dd>
                <dt>{label}</dt>
              </div>
            ))}
            <a href="#contact" className="btn-primary">Grow my channel</a>
          </dl>
        </div>
      </div>
    </section>
  )
}
