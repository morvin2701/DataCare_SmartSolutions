import { Icon } from './Icons.jsx'
import { Reveal, SectionHead, useInView } from './Reveal.jsx'
import { STATS_BAND, SUPPORT, TAG_GUIDE, WHY } from '../data.js'
import { useCountUp } from '../hooks.js'
import { useQuote } from '../quote.jsx'

/* ---------- Stats band ---------- */

function Stat({ n, suffix, label, start, delay, copy = false }) {
  const v = useCountUp(n, start, { delay, duration: 1400 })
  return (
    <div className="band-stat" aria-hidden={copy || undefined}>
      <dt>
        {v}
        {suffix}
      </dt>
      <dd>{label}</dd>
    </div>
  )
}

export function StatsBand() {
  const [ref, inView] = useInView({ threshold: 0.4 })
  // Two copies of the list make a seamless loop; the second is hidden from screen readers.
  const items = [...STATS_BAND, ...STATS_BAND]
  return (
    <div className={`band ${inView ? 'in' : ''}`} ref={ref}>
      <dl className="band-track">
        {items.map((s, i) => (
          <Stat key={i} {...s} start={inView} delay={(i % STATS_BAND.length) * 120} copy={i >= STATS_BAND.length} />
        ))}
      </dl>
    </div>
  )
}

/* ---------- Why DataCare ---------- */

export function Why() {
  return (
    <section className="section" id="why" aria-labelledby="why-title">
      <div className="container">
        <SectionHead
          id="why-title"
          eyebrow="Why DataCare"
          title="Built around how a jewellery showroom actually runs"
          text="RFID works when the tags, readers, software and staff are chosen together. That is what we do, from the first showroom visit to years after go-live."
        />
        <div className="why-grid">
          {WHY.map((w, i) => (
            <Reveal key={w.title} as="article" className="why-card" delay={i * 80}>
              <span className="why-icon">
                <Icon name={w.icon} size={24} strokeWidth={1.600} />
              </span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
              <span className="why-num">0{i + 1}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Tag guide ---------- */

const BAND_LABEL = { UHF: 'UHF · 865 to 867 MHz', HF: 'HF · 13.56 MHz' }

/* Read range on a five-step meter. */
const RANGE_STEPS = { 'Up to 5 m': 5, '2 to 3 m': 3, '1 to 2 m': 2, 'Up to 1 m': 1, 'A few cm': 0.4 }

function RangeMeter({ range }) {
  const steps = RANGE_STEPS[range] ?? 2.5
  return (
    <span className="range-meter" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => {
        const fill = Math.max(0, Math.min(1, steps - i))
        return <i key={i} style={{ '--f': fill }} />
      })}
    </span>
  )
}

/* Small line drawings of each tag type. */
const TAG_ART = {
  loop: (
    <>
      <rect x="6" y="11" width="30" height="14" rx="2.5" fill="#fff" />
      <path d="M11 18h20" strokeDasharray="2 2.5" />
      <path d="M36 18h6a5 5 0 0 1 0 10h-3" />
    </>
  ),
  butterfly: (
    <>
      <path d="M8 10h14a2 2 0 0 1 2 2v3h8v-3a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H34a2 2 0 0 1-2-2v-3h-8v3a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2Z" fill="#fff" />
      <path d="M11 18h8M37 18h8" strokeDasharray="2 2.5" />
    </>
  ),
  flat: (
    <>
      <rect x="5" y="9" width="46" height="18" rx="2.5" fill="#fff" />
      <path d="M11 18h5v-4h4v8h4v-8h4v8h4v-8h4v4h5" />
      <rect x="25" y="15" width="6" height="6" rx="1" fill="currentColor" />
    </>
  ),
  metal: (
    <>
      <rect x="8" y="22" width="40" height="7" rx="1.5" fill="currentColor" opacity="0.25" />
      <rect x="17" y="9" width="22" height="13" rx="3" fill="#fff" />
      <path d="M22 15.5h12" strokeDasharray="2 2.5" />
    </>
  ),
  hard: (
    <>
      <rect x="9" y="8" width="38" height="20" rx="10" fill="#fff" />
      <circle cx="18" cy="18" r="3.5" />
      <path d="M26 18h13" strokeDasharray="2 2.5" />
    </>
  ),
  nfc: (
    <>
      <rect x="13" y="6" width="30" height="24" rx="5" fill="#fff" />
      <path d="M24 13a7 7 0 0 1 0 10M28.5 10a11 11 0 0 1 0 16" />
      <circle cx="21" cy="18" r="1.5" fill="currentColor" />
    </>
  ),
}

function TagArt({ kind }) {
  return (
    <svg className="tag-art" viewBox="0 0 56 36" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {TAG_ART[kind]}
    </svg>
  )
}

export function TagGuide() {
  const { has, toggle, add } = useQuote()
  const added = has('softtag')
  return (
    <section className="section section-tint" id="tags" aria-labelledby="tags-title">
      <div className="container">
        <SectionHead
          id="tags-title"
          eyebrow="Tag selection guide"
          title="Soft and hard tags for every kind of piece"
          text="We supply both soft printed labels and reusable hard tags. A label that suits a ring is wrong for a heavy bangle or a karigar packet; read ranges below are typical, confirmed on your own pieces at the showroom survey."
        >
          <button
            type="button"
            className={`btn ${added ? 'btn-added' : 'btn-outline'}`}
            aria-pressed={added}
            onClick={() => (added ? toggle('softtag') : add('softtag'))}
          >
            <Icon name={added ? 'check' : 'plus'} size={16} />
            {added ? 'Tags added to quote' : 'Add tags to quote'}
          </button>
        </SectionHead>

        <Reveal className="tag-table" role="table" aria-label="Tag types and their uses" delay={60}>
          <div className="tag-row tag-head" role="row">
            <span role="columnheader">Tag type</span>
            <span role="columnheader">Best for</span>
            <span role="columnheader">
              Read range <small>handheld reader</small>
            </span>
            <span role="columnheader">Good to know</span>
          </div>
          {TAG_GUIDE.map((t, i) => (
            <div className="tag-row" role="row" key={t.name} style={{ '--i': i }}>
              <span role="cell" className="tag-name">
                <span className={`tag-thumb ${t.img ? 'has-photo' : ''}`}>
                  {t.img ? (
                    <img src={t.img} alt={t.name} loading="lazy" />
                  ) : (
                    <TagArt kind={t.kind} />
                  )}
                </span>
                <span>
                  <strong>
                    {t.name}
                    {t.family && (
                      <em className={`tag-family tag-family-${t.family.toLowerCase()}`}>{t.family}</em>
                    )}
                  </strong>
                  <small>{BAND_LABEL[t.band]}</small>
                </span>
              </span>
              <span role="cell" className="tag-best" data-label="Best for">
                {t.best.map((x) => (
                  <em key={x}>{x}</em>
                ))}
              </span>
              <span role="cell" className="tag-range" data-label="Read range">
                <RangeMeter range={t.range} />
                <strong>{t.range}</strong>
              </span>
              <span role="cell" className="tag-note" data-label="Good to know">
                {t.note}
              </span>
            </div>
          ))}
          <p className="tag-foot">
            Ranges are for loose pieces read with a handheld reader. Dense trays and metal reduce range, which is why we
            test on your own stock before quoting.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Support and AMC ---------- */

export function Support() {
  return (
    <section className="section section-navy section-support" id="support" aria-labelledby="support-title">
      <div className="container">
        <SectionHead
          light
          id="support-title"
          eyebrow="Service and AMC"
          title="Supported long after installation"
          text="A showroom counts every day, so we plan for printheads that wear, batteries that age, label rolls that run out and staff that change."
        >
          <a href="#contact" className="btn btn-light">
            Ask about an AMC <Icon name="arrow" size={18} />
          </a>
        </SectionHead>
        <div className="support-grid">
          {SUPPORT.map((s, i) => (
            <Reveal key={s.title} as="article" className="support-card" delay={i * 70}>
              <span className="support-icon">
                <Icon name={s.icon} size={22} strokeWidth={1.600} />
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
