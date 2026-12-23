import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { CATEGORIES, FOLDERS, itemsFor, thumbUrl, previewUrl, viewUrl } from '../data/work'
import './Work.css'

const pad = (n) => String(n).padStart(2, '0')

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <polygon points="8,5 20,12 8,19" fill="currentColor" />
    </svg>
  )
}

/* ---------- Lightbox player ---------- */
function Lightbox({ items, index, onClose, onStep }) {
  const item = items[index]
  const closeRef = useRef(null)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    const opener = document.activeElement
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') onStep(1)
      else if (e.key === 'ArrowLeft') onStep(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      opener?.focus?.()
    }
  }, [onClose, onStep])

  if (!item) return null

  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={item.title} onClick={onClose}>
      <div className="lb-inner" onClick={(e) => e.stopPropagation()}>
        <div className="lb-bar">
          <span className="lb-meta">{item.catLabel} · {pad(index + 1)}/{pad(items.length)}</span>
          <a className="lb-open" href={viewUrl(item.id)} target="_blank" rel="noreferrer">Open in Drive ↗</a>
          <button ref={closeRef} className="lb-close" onClick={onClose} aria-label="Close player">✕</button>
        </div>

        <div className={`lb-stage lb-${item.ratio}`}>
          {item.type === 'image' ? (
            <img src={thumbUrl(item.id, 'w1600')} alt={item.title} />
          ) : (
            <iframe
              key={item.id}
              src={previewUrl(item.id)}
              title={item.title}
              allow="autoplay; fullscreen"
              allowFullScreen
            />
          )}
        </div>

        <div className="lb-foot">
          {items.length > 1 && (
            <button className="work-arrow" onClick={() => onStep(-1)} aria-label="Previous">←</button>
          )}
          <div className="lb-title">
            <b>{item.title}</b>
            {item.desc && <small>{item.desc}</small>}
          </div>
          {items.length > 1 && (
            <button className="work-arrow" onClick={() => onStep(1)} aria-label="Next">→</button>
          )}
        </div>
      </div>
    </div>
  )
}

/* ---------- Work section ---------- */
export default function Work() {
  // Categories with no items stay hidden on the live site, but show in dev so you can see where to add work.
  const visibleCats = useMemo(
    () => CATEGORIES.filter((c) => c.items.length > 0 || import.meta.env.DEV),
    []
  )
  const totalCount = useMemo(() => CATEGORIES.reduce((n, c) => n + c.items.length, 0), [])

  const [tab, setTab] = useState('all')
  const items = useMemo(() => itemsFor(tab), [tab])
  const currentCat = CATEGORIES.find((c) => c.key === tab)

  const [active, setActive] = useState(0)
  const [pads, setPads] = useState([24, 24])
  const [lb, setLb] = useState(null)
  const [broken, setBroken] = useState({}) // thumbnails Drive failed to serve

  const trackRef = useRef(null)
  const cardRefs = useRef([])
  const activeRef = useRef(0)
  const rafRef = useRef(0)
  const lbRef = useRef(null)
  const drag = useRef({ startX: 0, startLeft: 0, moved: 0 })

  useEffect(() => { lbRef.current = lb }, [lb])

  /* Centre the first and last card by padding the track. */
  const measure = useCallback(() => {
    const t = trackRef.current
    const els = cardRefs.current.slice(0, items.length).filter(Boolean)
    if (!t || !els.length) return
    const w = t.clientWidth
    setPads([
      Math.max(16, (w - els[0].offsetWidth) / 2),
      Math.max(16, (w - els[els.length - 1].offsetWidth) / 2),
    ])
  }, [items.length])

  /* Work out which card sits closest to the centre of the track. */
  const updateActive = useCallback(() => {
    const t = trackRef.current
    if (!t) return
    const centre = t.scrollLeft + t.clientWidth / 2
    let best = 0
    let bestD = Infinity
    cardRefs.current.slice(0, items.length).forEach((el, i) => {
      if (!el) return
      const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - centre)
      if (d < bestD) { bestD = d; best = i }
    })
    activeRef.current = best
    setActive(best)
  }, [items.length])

  const onScroll = useCallback(() => {
    cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(updateActive)
  }, [updateActive])

  const goTo = useCallback((i, behavior = 'smooth') => {
    const t = trackRef.current
    const el = cardRefs.current[i]
    if (!t || !el) return
    t.scrollTo({ left: el.offsetLeft - (t.clientWidth - el.offsetWidth) / 2, behavior })
  }, [])

  /* Reset the carousel whenever the category changes. */
  useEffect(() => {
    cardRefs.current.length = items.length
    activeRef.current = 0
    setActive(0)
    trackRef.current?.scrollTo({ left: 0, behavior: 'auto' })
    measure()
  }, [items, measure])

  useEffect(() => {
    const t = trackRef.current
    if (!t) return undefined
    const ro = new ResizeObserver(measure)
    ro.observe(t)
    return () => ro.disconnect()
  }, [measure])

  useEffect(() => () => cancelAnimationFrame(rafRef.current), [])

  /* Mouse drag-to-scroll. Touch and trackpad use native scrolling. */
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    const t = trackRef.current
    drag.current = { startX: e.clientX, startLeft: t.scrollLeft, moved: 0 }
    t.classList.add('is-dragging')

    const move = (ev) => {
      const dx = ev.clientX - drag.current.startX
      drag.current.moved = Math.max(drag.current.moved, Math.abs(dx))
      t.scrollLeft = drag.current.startLeft - dx
    }
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      t.classList.remove('is-dragging')
      goTo(activeRef.current)
      // Let the click that follows a drag be ignored, then reset.
      setTimeout(() => { drag.current.moved = 0 }, 0)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(Math.min(items.length - 1, activeRef.current + 1)) }
    if (e.key === 'ArrowLeft')  { e.preventDefault(); goTo(Math.max(0, activeRef.current - 1)) }
  }

  const openCard = (i) => {
    if (drag.current.moved > 6) return
    setLb(i)
  }

  const closeLb = useCallback(() => setLb(null), [])
  const stepLb = useCallback((dir) => {
    const cur = lbRef.current
    if (cur === null) return
    const next = (cur + dir + items.length) % items.length
    lbRef.current = next
    setLb(next)
    goTo(next, 'auto') // keep the carousel behind the player in sync
  }, [items.length, goTo])

  const label = tab === 'all' ? 'All work' : currentCat?.label

  return (
    <section id="editing" className="work">
      <div className="container">
        <div className="work-head">
          <span className="label">Work showcase</span>
          <div className="work-head-main">
            <div>
              <h2 className="work-title">A selection of my best work.</h2>
              <p className="work-lede">
                Video editing and design across educational, promotional, cinematic and fan-page
                content. Pick a track and swipe.
              </p>
            </div>
            <a href={FOLDERS.freelance} target="_blank" rel="noreferrer" className="btn-primary">View all</a>
          </div>
        </div>

        <div className="work-tabs" role="tablist" aria-label="Work categories">
          <button
            role="tab"
            aria-selected={tab === 'all'}
            className={`work-tab ${tab === 'all' ? 'on' : ''}`}
            onClick={() => setTab('all')}
          >
            All<sup>{totalCount}</sup>
          </button>
          {visibleCats.map((c) => (
            <button
              key={c.key}
              role="tab"
              aria-selected={tab === c.key}
              className={`work-tab ${tab === c.key ? 'on' : ''}`}
              onClick={() => setTab(c.key)}
            >
              <em>{c.code}</em>{c.label}<sup>{c.items.length}</sup>
            </button>
          ))}
        </div>

        <p className="work-desc">
          {tab === 'all' ? 'Everything, mixed. Pick a track above to filter.' : currentCat?.desc}
        </p>
      </div>

      {items.length === 0 ? (
        <div className="container">
          <div className="work-empty">
            Nothing here yet. Add Drive file IDs for “{label}” in <code>src/data/work.js</code>.
          </div>
        </div>
      ) : (
        <div className="work-carousel" role="region" aria-roledescription="carousel" aria-label={`${label} carousel`}>
          <div
            ref={trackRef}
            className="work-track"
            tabIndex={0}
            onScroll={onScroll}
            onPointerDown={onPointerDown}
            onKeyDown={onKeyDown}
            style={{ paddingLeft: pads[0], paddingRight: pads[1] }}
          >
            {items.map((it, i) => {
              const d = Math.abs(i - active)
              return (
                <article
                  key={`${it.cat}-${it.id}`}
                  ref={(el) => { cardRefs.current[i] = el }}
                  className={`wcard wcard-${it.ratio} ${d === 0 ? 'is-active' : d === 1 ? 'is-near' : ''}`}
                >
                  <button className="wthumb" onClick={() => openCard(i)} aria-label={`Play ${it.title}`}>
                    {broken[it.id] ? (
                      <span className="wcard-fallback" aria-hidden="true"><PlayIcon /></span>
                    ) : (
                      <img
                        src={thumbUrl(it.id, it.ratio === 'landscape' ? 'w900' : 'w600')}
                        alt=""
                        loading="lazy"
                        draggable={false}
                        onError={() => setBroken((b) => ({ ...b, [it.id]: true }))}
                      />
                    )}
                    <span className="wcard-num">{pad(i + 1)}</span>
                    <span className="wcard-cat">{it.catLabel}</span>
                    <span className="wcard-play"><PlayIcon /></span>
                  </button>
                  <div className="wmeta">
                    <div className="wmeta-text">
                      <b>{it.title}</b>
                      <small>{it.desc || it.catLabel}</small>
                    </div>
                    <button className="wview" onClick={() => openCard(i)} aria-label={`View ${it.title}`}>
                      View <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="container work-controls">
            <div className="work-count"><b>{pad(active + 1)}</b> / {pad(items.length)}</div>
            <div className="work-bar" aria-hidden="true">
              <i style={{ transform: `scaleX(${(active + 1) / items.length})` }} />
            </div>
            <div className="work-arrows">
              <button className="work-arrow" onClick={() => goTo(Math.max(0, active - 1))} disabled={active === 0} aria-label="Previous">←</button>
              <button className="work-arrow" onClick={() => goTo(Math.min(items.length - 1, active + 1))} disabled={active === items.length - 1} aria-label="Next">→</button>
            </div>
          </div>
        </div>
      )}

      <div className="container work-folders">
        <span>Full folders</span>
        <a href={FOLDERS.freelance} target="_blank" rel="noreferrer">Freelance edits ↗</a>
        <a href={FOLDERS.unacademy} target="_blank" rel="noreferrer">Unacademy edits ↗</a>
      </div>

      {lb !== null && <Lightbox items={items} index={lb} onClose={closeLb} onStep={stepLb} />}
    </section>
  )
}
