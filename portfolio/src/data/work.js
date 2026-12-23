/**
 * PORTFOLIO CONTENT
 * -----------------
 * To add a piece of work: paste its Google Drive file ID into the right category.
 *   Drive link:  https://drive.google.com/file/d/<THIS_PART>/view
 *
 * item = {
 *   id:    'DRIVE_FILE_ID',
 *   title: 'Name shown on the card',
 *   desc:  'optional one-liner',
 *   ratio: 'portrait' | 'landscape' | 'square'   (default: the category's ratio)
 *   type:  'video' | 'image'                     (default: 'video'; use 'image' for graphic design)
 * }
 *
 * Categories with no items are hidden on the live site (visible in dev so you can see where to add).
 * Files must be shared as "Anyone with the link can view" for the preview player to work.
 */

export const FOLDERS = {
  unacademy: 'https://drive.google.com/drive/folders/1iLkxV2196Ya9aecIiVhbNbfM9Asw2OVm?usp=drive_link',
  freelance: 'https://drive.google.com/drive/folders/1z-G4bxIqAfXX-2phqjY3rAHTuljw6bqV?usp=drive_link',
}

export const CATEGORIES = [
  {
    key: 'educational',
    label: 'Educational',
    code: 'V1',
    ratio: 'portrait',
    desc: 'Lecture and explainer edits built for retention. Cut for Unacademy.',
    items: [
      { id: '1X-LreFiTHDMxxNaoBsdAyHsesiotETfs', title: 'Unacademy Edit 01' },
      { id: '1r6TTHx6_2wPlA6Ghu4s0MPqEUDGpKZvo', title: 'Unacademy Edit 02' },
      { id: '1rpiw3TAeGu9PzwTE-F5FZhatfjt56yoW', title: 'Unacademy Edit 03' },
      { id: '1vAhVdQX8hYU1w87_BhOHnTON7vw_5xk4', title: 'Unacademy Edit 04' },
      { id: '1ac72ni_XTuXv_YnlXBG-jcPq_qQWblGR', title: 'Unacademy Edit 05' },
      { id: '19YwVlfvu3wU838yr4hZ164sS7Zl7qN51', title: 'Unacademy Edit 06' },
    ],
  },
  {
    key: 'promotional',
    label: 'Promotional',
    code: 'V2',
    ratio: 'landscape',
    desc: 'Event and brand promos. Directed, shot support and edited.',
    items: [
      {
        id: '1n-ZDq9dm1a0AIHSY2fi4fYdMAoJY1z7x',
        title: 'School Annual Function Promo',
        desc: 'Directed and supported digital media. Full promo video of the annual function.',
      },
    ],
  },
  {
    key: 'shorts',
    label: 'Reels & Shorts',
    code: 'V3',
    ratio: 'portrait',
    desc: '9:16 hooks, reels and shorts, paced for the scroll.',
    items: [
      { id: '1JcH5T1mpuXH3ifUXoVWq_VKqa9yezTEL', title: 'Anushree Foods', desc: 'Brand reel' },
      { id: '1ga5ufEEv2IWTOYB9L_erQ9csUB8hIrES', title: 'Context Engineering', desc: 'Tech explainer reel' },
      { id: '1QXO35bfD9AszTsNJxH41dsOhxWCyy3u1', title: 'Sushma', desc: 'Creator reel' },
      { id: '11TgidDl2NBvyGho4QccCdDbeRPsyqpH-', title: 'Borderplus' },
      { id: '1-WX1CUQBXk1k3pWaRtkaLgtOIaPAeC7V', title: 'Short Edit 02' },
      { id: '1TGGLvoHZyK_UC71ryu74axT_CdxICeqg', title: 'Short Edit 03' },
      { id: '1-Up3nH1AX_SGSdTcR0KhM-4ACwh7TTIN', title: 'Short Edit 04' },
      { id: '1J_S1sBu-8plyOfqxxgEk2t_I9-iiIC_0', title: 'Short Edit 05' },
      { id: '18JHxNKdAnk0QY9ymrZpvI4iHL9Yxvq09', title: 'Short Edit 06' },
    ],
  },
  {
    key: 'longform',
    label: 'Long-Form',
    code: 'V4',
    ratio: 'landscape',
    desc: '16:9 YouTube edits with story, pacing and sound design.',
    items: [
      { id: '1HdjIODCI-17kzh2t8mFyCDo04RR-sueX', title: 'Long Form Edit 01' },
      { id: '1EiJlhuTkkKuqOWXBtIXJgt98QUjBkvDH', title: 'Long Form Edit 02' },
    ],
  },
  {
    key: 'cinematic',
    label: 'Cinematic',
    code: 'V5',
    ratio: 'landscape',
    desc: 'Colour, sound and pacing worked like a film.',
    items: [],
  },
  {
    key: 'fanpages',
    label: 'Fan Pages',
    code: 'V6',
    ratio: 'portrait',
    desc: 'Fast-cut, trend-driven edits for fan pages.',
    items: [],
  },
  {
    key: 'graphic',
    label: 'Graphic Design',
    code: 'G1',
    ratio: 'square',
    desc: 'Thumbnails, posters and social creatives.',
    items: [],
  },
]

/* ---------- helpers ---------- */

export const thumbUrl = (id, size = 'w600') => `https://drive.google.com/thumbnail?id=${id}&sz=${size}`
export const previewUrl = (id) => `https://drive.google.com/file/d/${id}/preview`
export const viewUrl = (id) => `https://drive.google.com/file/d/${id}/view`

/** Attach category info to each item so cards and the lightbox know where they came from. */
function withMeta(cat) {
  return cat.items.map((it) => ({
    type: 'video',
    ratio: cat.ratio,
    ...it,
    cat: cat.key,
    catLabel: cat.label,
  }))
}

/** Items for a tab. "all" interleaves categories so portrait and landscape cards alternate. */
export function itemsFor(key) {
  if (key !== 'all') {
    const cat = CATEGORIES.find((c) => c.key === key)
    return cat ? withMeta(cat) : []
  }
  const lists = CATEGORIES.map(withMeta).filter((l) => l.length)
  const out = []
  const longest = Math.max(0, ...lists.map((l) => l.length))
  for (let i = 0; i < longest; i++) {
    for (const l of lists) if (l[i]) out.push(l[i])
  }
  return out
}
