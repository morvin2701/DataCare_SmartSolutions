import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Icon } from '../components/Icons.jsx'
import { Contact } from '../components/Contact.jsx'
import { INDUSTRIES, PRODUCTS, STATS_BAND, STEPS, SUPPORT, TAG_GUIDE, WHY } from '../data.js'
import { SITE } from '../config.js'
import { useQuote } from '../quote.jsx'
import { useTilt } from '../hooks.js'
import { SceneMount } from './SceneMount.jsx'
import { Bubbles } from './Bubbles.jsx'
import { watchProgress } from './useJourney.js'
import { useSmoothScroll } from './useSmoothScroll.js'
import { journey, subscribe } from '../scene/store.js'

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const win = (a, from, len) => clamp01((a - from) / len)

/* Calls cb with the stage's animation progress (0 to 1) as the journey
   writes it, so numbers count from the scroll position and run back on the
   way up. */
function useStageProgress(ref, cb) {
  useEffect(() => {
    const stage = ref.current?.closest('.stage')
    if (!stage) return
    return watchProgress(stage, cb)
  }, [ref, cb])
}

/* A heading split into words and letters so each letter can rise out of
   its line on its own. Words between underscores ("_one supplier._") take
   the gold accent. The heading keeps its plain text for readers. */
export function Mark({ text }) {
  const words = [[]]
  let accent = false
  for (const c of text) {
    if (c === '_') accent = !accent
    else if (c === ' ') words.push([])
    else words[words.length - 1].push({ c, accent })
  }
  let i = 0
  return words.map((w, wi) => (
    <span key={wi}>
      <span className="wd">
        {w.map((ch, ci) => (
          <span key={ci} className={`ch ${ch.accent ? 'lt' : ''}`} style={{ '--i': i++ }}>
            {ch.c}
          </span>
        ))}
      </span>
      {wi < words.length - 1 ? ' ' : ''}
    </span>
  ))
}

/* One screen of the journey. Pinned stages hold their copy in place while
   the camera moves; flow stages are ordinary content that scrolls. */
function Stage({ id, theme = 'dark', pin = false, className = '', children, ...rest }) {
  return (
    <section className={`stage ${pin ? 'stage-pin' : 'stage-flow'} stage-${id} ${className}`} id={id} data-theme={theme} {...rest}>
      <div className="stage-ui">
        <div className="container">{children}</div>
      </div>
    </section>
  )
}

function Kicker({ children }) {
  return <p className="j-kicker">{children}</p>
}

/* Thin progress bar along the top and the chapter counter. */
function Hud() {
  const chapter = useSyncExternalStore(
    subscribe,
    () => journey.chapter,
    () => 0,
  )
  return (
    <>
      <div className="jbar" aria-hidden="true">
        <i />
      </div>
      <p className="jch" aria-hidden="true">
        <b>{String(chapter + 1).padStart(2, '0')}</b> / 12
      </p>
    </>
  )
}

/* ---------- 0. Intro ---------- */
function Intro() {
  return (
    <Stage id="top" pin aria-labelledby="hero-title">
      <div className="j-copy j-copy-center">
        <Kicker>RFID for jewellery · Ahmedabad, Gujarat</Kicker>
        <h1 id="hero-title" className="j-title" aria-label="From tray to bill, every piece counted.">
          <Mark text="From tray to bill," />
          <br />
          <Mark text="every piece _counted._" />
        </h1>
        <p className="j-text">One tag on every piece, a reader over every tray, and the bill filled from the tag.</p>
        <div className="j-actions">
          <a href="#contact" className="btn btn-primary btn-lg btn-glow">
            Request a quote <Icon name="arrow" size={18} />
          </a>
          <a href="#products" className="btn btn-light btn-lg">
            Browse products
          </a>
        </div>
      </div>
      <p className="j-cue" aria-hidden="true">
        scroll to begin
        <i />
      </p>
    </Stage>
  )
}

/* ---------- 1. The tag ---------- */
function Tag() {
  return (
    <Stage id="tag" pin aria-labelledby="tag-title">
      <div className="j-copy">
        <Kicker>01 · The tag</Kicker>
        <h2 id="tag-title" className="j-title" aria-label="One tag per piece.">
          <Mark text="One tag _per piece._" />
        </h2>
        <p className="j-text">
          A small printed loop or butterfly label carrying design, weight and purity. It costs less than a cup of chai,
          sits where your price tag already sits, and comes off at billing.
        </p>
        <a href="#products" className="j-link">
          See the tags <Icon name="arrow" size={16} />
        </a>
      </div>
    </Stage>
  )
}

/* ---------- 2. The count ---------- */
const TRAY = { name: 'Tray 1 · Rings', total: 48 }

function Count() {
  const ref = useRef(null)
  const numRef = useRef(null)
  const barRef = useRef(null)
  useStageProgress(ref, (a) => {
    const u = win(a, 0.12, 0.66)
    if (numRef.current) numRef.current.textContent = Math.round(TRAY.total * u)
    if (barRef.current) barRef.current.style.transform = `scaleX(${u.toFixed(3)})`
    ref.current?.classList.toggle('is-done', u >= 1)
  })
  return (
    <Stage id="count" theme="light" pin aria-labelledby="count-title">
      <div className="j-split">
        <div className="j-copy">
          <Kicker>02 · The count</Kicker>
          <h2 id="count-title" className="j-title" aria-label="A full tray in seconds.">
            <Mark text="A full tray _in seconds._" />
          </h2>
          <p className="j-text">
            Sweep the reader over the tray and every piece answers at once. The whole showroom is counted in minutes,
            every morning and every evening, and nobody touches a piece.
          </p>
        </div>
        <div className="j-visual">
          <div className="meter" ref={ref}>
            <div className="meter-head">
              <span>{TRAY.name}</span>
              <span className="meter-live">
                <i className="live-dot" /> Counting
              </span>
            </div>
            <p className="meter-num">
              <strong ref={numRef}>0</strong>
              <span>/ {TRAY.total} pieces</span>
            </p>
            <span className="meter-bar">
              <i ref={barRef} />
            </span>
            <ul className="meter-list">
              {['Ring R-1042', 'Ring R-1043', 'Ring R-1051', 'Ring R-1058'].map((r, i) => (
                <li key={r} style={{ '--i': i }}>
                  <span>{r}</span>
                  <b>Found</b>
                </li>
              ))}
            </ul>
            <p className="meter-done">
              <Icon name="check" size={16} strokeWidth={3} /> Tray matched, 1.2 seconds
            </p>
          </div>
        </div>
      </div>
    </Stage>
  )
}

/* ---------- 3. The bill ---------- */
const BILL_ROWS = [
  ['Ring R-1042', '22K', '4.820 g', '₹ 42,300'],
  ['Chain C-0388', '22K', '12.410 g', '₹ 1,08,900'],
]
const inr = (n) => '₹ ' + Math.round(n).toLocaleString('en-IN')

function Bill() {
  const ref = useRef(null)
  const pieces = useRef(null)
  const weight = useRef(null)
  const total = useRef(null)
  const status = useRef(null)
  useStageProgress(ref, (a) => {
    const u = win(a, 0.22, 0.5)
    if (pieces.current) pieces.current.textContent = String(Math.round(2 * u))
    if (weight.current) weight.current.textContent = (17.23 * u).toFixed(3) + ' g'
    if (total.current) total.current.textContent = inr(151200 * u)
    if (status.current) status.current.textContent = a > 0.7 ? 'Removed' : 'On piece'
  })
  return (
    <Stage id="bill" theme="light" pin aria-labelledby="bill-title">
      <div className="j-split">
        <div className="j-copy">
          <Kicker>03 · The bill</Kicker>
          <h2 id="bill-title" className="j-title" aria-label="Place it on the counter. The bill fills itself.">
            <Mark text="Place it on the counter. _The bill fills itself._" />
          </h2>
          <p className="j-text">
            The counter reader picks up the tag. Item, purity, weight and price land in the invoice inside{' '}
            {SITE.erpName}. Nothing is retyped and nothing is missed.
          </p>
        </div>
        <div className="j-visual">
          <div className="erp-window bill-window" ref={ref}>
            <div className="erp-bar-top">
              <span className="erp-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="erp-title">{SITE.erpName} · Sales invoice · Counter 2</span>
              <span className="erp-live">
                <span className="erp-dot" /> Reader on
              </span>
            </div>
            <table className="erp-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Purity</th>
                  <th>Weight</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {BILL_ROWS.map((r, i) => (
                  <tr key={r[0]} className="bill-row" style={{ '--i': i }}>
                    {r.map((c) => (
                      <td key={c}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="erp-foot">
              <div className="erp-kpi">
                <span>Pieces</span>
                <strong ref={pieces}>2</strong>
              </div>
              <div className="erp-kpi">
                <span>Gross weight</span>
                <strong ref={weight}>17.230 g</strong>
              </div>
              <div className="erp-kpi">
                <span>Total</span>
                <strong ref={total}>₹ 1,51,200</strong>
              </div>
              <div className="erp-kpi">
                <span>Tag status</span>
                <strong className="ok-text" ref={status}>
                  Removed
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Stage>
  )
}

/* ---------- 4. The software ---------- */
const SCREENS = [
  { title: 'Count', rows: [['Tray 1 · Rings', '48 / 48'], ['Tray 2 · Chains', '36 / 36'], ['Tray 3 · Bangles', '23 / 24']] },
  { title: 'Missing', rows: [['Bangle B-0217', 'Tray 3'], ['Last seen', 'Today 10:40'], ['Checked by', 'Priya']] },
  { title: 'Find', rows: [['Ring R-1042', 'Found'], ['Signal', 'Strong'], ['Location', 'Tray 1']] },
]

function Software() {
  const ref = useRef(null)
  const [screen, setScreen] = useState(0)
  // The tab follows the scroll, the same way the phone in the scene does.
  useStageProgress(ref, (a) => setScreen(Math.min(2, Math.floor(a * 3))))
  const s = SCREENS[screen]
  return (
    <Stage id="software" theme="deep" pin aria-labelledby="software-title">
      <div className="j-split j-split-rev">
        <div className="j-copy">
          <Kicker>04 · The software</Kicker>
          <h2 id="software-title" className="j-title" aria-label="Counted on a handheld. Synced with the ERP.">
            <Mark text="Counted on a handheld. _Synced with the ERP._" />
          </h2>
          <p className="j-text">
            Our counting application runs on an Android handheld: tray counts, missing-piece analysis, find a piece
            and group audits. Every read lands in {SITE.erpName} as it happens.
          </p>
          <ul className="j-points">
            <li>Pieces are tagged at purchase entry</li>
            <li>Counted against stock, branch by branch</li>
            <li>Reads queue offline and sync when the network returns</li>
          </ul>
        </div>
        <div className="j-visual">
          <div className="phone" ref={ref}>
            <div className="phone-notch" />
            <div className="phone-screen">
              <div className="phone-head">
                <span className="phone-logo">DC</span>
                <span>{SITE.name}</span>
              </div>
              <div className="phone-tabs" role="tablist" aria-label="Application screens">
                {SCREENS.map((x, i) => (
                  <button key={x.title} type="button" role="tab" aria-selected={i === screen} className={i === screen ? 'is-active' : ''} onClick={() => setScreen(i)}>
                    {x.title}
                  </button>
                ))}
              </div>
              <div className="phone-body" key={screen}>
                <p className="phone-title">{s.title}</p>
                {s.rows.map(([k, v], i) => (
                  <div className="phone-row" key={k} style={{ '--i': i }}>
                    <span>{k}</span>
                    <strong>{v}</strong>
                  </div>
                ))}
                <div className="phone-sync">
                  <Icon name="sync" size={14} className="spin" /> Synced with {SITE.erpName}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Stage>
  )
}

/* ---------- 5. Why ---------- */
function Why() {
  const ref = useRef(null)
  const nums = useRef([])
  useStageProgress(ref, (a) => {
    STATS_BAND.forEach((s, i) => {
      const el = nums.current[i]
      if (el) el.textContent = String(Math.round(s.n * win(a, 0.08 + i * 0.07, 0.4))) + s.suffix
    })
  })
  const badges = WHY.map((w) => w.title)
  return (
    <Stage id="why" pin aria-labelledby="why-title">
      <div className="j-copy j-copy-center">
        <Kicker>05 · Why showrooms switch</Kicker>
        <h2 id="why-title" className="j-title" aria-label="Tested on your own pieces first.">
          <Mark text="Tested on _your own pieces_ first." />
        </h2>
        <p className="j-text">
          At the survey we tag a few of your rings, chains and bangles and sweep your own trays, so you see the count
          before you buy anything.
        </p>
      </div>
      <dl className="j-stats" ref={ref}>
        {STATS_BAND.map((s, i) => (
          <div key={s.label} style={{ '--i': i }}>
            <dt ref={(el) => (nums.current[i] = el)}>
              {s.n}
              {s.suffix}
            </dt>
            <dd>{s.label}</dd>
          </div>
        ))}
      </dl>
      <div className="ticker" aria-label="What you get">
        <ul className="ticker-track">
          {[...badges, ...badges].map((b, i) => (
            <li key={i} aria-hidden={i >= badges.length || undefined}>
              <Icon name="check" size={14} strokeWidth={3} /> {b}
            </li>
          ))}
        </ul>
      </div>
    </Stage>
  )
}

/* ---------- 6. Products ---------- */
function AddButton({ id }) {
  const { has, toggle, add } = useQuote()
  const added = has(id)
  return (
    <button type="button" className={`btn btn-small ${added ? 'btn-added' : 'btn-light'}`} aria-pressed={added} onClick={() => (added ? toggle(id) : add(id))}>
      <Icon name={added ? 'check' : 'plus'} size={15} />
      {added ? 'Added to quote' : 'Add to quote'}
    </button>
  )
}

function ProductCard({ p, i }) {
  const tilt = useTilt({ max: 5 })
  return (
    <li
      ref={tilt}
      className="pr-card sr"
      style={{ '--i': i }}
      onPointerEnter={() => (journey.hover = i)}
      onPointerLeave={() => (journey.hover = -1)}
    >
      <figure className="pr-photo">
        <img src={p.img} alt={p.title} loading="lazy" />
        <figcaption>{p.tag}</figcaption>
        <span className="pr-index" aria-hidden="true">
          0{i + 1}
        </span>
      </figure>
      <div className="pr-body">
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        <ul className="pr-facts">
          {p.facts.map((f) => (
            <li key={f}>
              <Icon name="check" size={14} strokeWidth={2.6} /> {f}
            </li>
          ))}
        </ul>
      </div>
      <div className="pr-foot">
        <span>Price on request</span>
        <AddButton id={p.id} />
      </div>
    </li>
  )
}

function Products() {
  return (
    <Stage id="products" theme="deep" aria-labelledby="products-title">
      <div className="frost">
        <div className="j-copy j-copy-center">
          <Kicker>06 · What we supply</Kicker>
          <h2 id="products-title" className="j-title j-title-sm" aria-label="Everything from one supplier.">
            <Mark text="Everything from _one supplier._" />
          </h2>
          <p className="j-text">
            Tags, the printer that encodes them, the reader that counts them, and the application that ties it to the
            ERP. Pick what you need and send one enquiry.
          </p>
        </div>
        <ul className="pr-grid">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} p={p} i={i} />
          ))}
        </ul>
      </div>
    </Stage>
  )
}

/* ---------- 7. Use cases ---------- */
function Solutions() {
  return (
    <Stage id="solutions" aria-labelledby="solutions-title">
      <div className="frost">
        <div className="j-copy j-copy-center">
          <Kicker>07 · Jewellery use cases</Kicker>
          <h2 id="solutions-title" className="j-title j-title-sm" aria-label="Six jobs, one system.">
            <Mark text="Six jobs, _one system._" />
          </h2>
          <p className="j-text">Open a bubble to see where each one is used on your floor.</p>
        </div>
        <Bubbles items={INDUSTRIES} />
      </div>
    </Stage>
  )
}

/* ---------- 8. Tag guide ---------- */
/* Read range as a share of the longest (5 m), for the bar in each row. */
const reach = (range) => {
  const m = range.match(/(\d+(?:\.\d+)?)\s*m\s*$/)
  if (/cm/.test(range)) return 0.06
  return m ? Math.min(1, parseFloat(m[1]) / 5) : 0.3
}

function TagGuide() {
  return (
    <Stage id="tags" theme="light" aria-labelledby="tags-title">
      <div className="frost frost-light">
        <div className="j-copy j-copy-center">
          <Kicker>08 · Tag guide</Kicker>
          <h2 id="tags-title" className="j-title j-title-sm" aria-label="Which tag for which piece.">
            <Mark text="Which tag for _which piece._" />
          </h2>
          <p className="j-text">Six label types cover a jewellery showroom. We confirm the mix at the survey.</p>
        </div>
        <ul className="tg-list">
          {TAG_GUIDE.map((t, i) => (
            <li key={t.kind} className="tg-row sr" style={{ '--i': i, '--v': reach(t.range) }}>
              <img src={t.img} alt="" loading="lazy" />
              <div className="tg-name">
                <h3>{t.name}</h3>
                <span>
                  {t.family} · {t.band}
                </span>
              </div>
              <p className="tg-best">{t.best.join(' · ')}</p>
              <p className="tg-note">{t.note}</p>
              <span className="tg-range">
                {t.range}
                <i className="tg-bar">
                  <b />
                </i>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Stage>
  )
}

/* ---------- 9. Process ---------- */
function Process() {
  return (
    <Stage id="process" theme="light" aria-labelledby="process-title">
      <div className="frost frost-light">
        <div className="j-copy j-copy-center">
          <Kicker>09 · How a project runs</Kicker>
          <h2 id="process-title" className="j-title j-title-sm" aria-label="Survey to go‑live in four steps.">
            <Mark text="Survey to go‑live in _four steps._" />
          </h2>
        </div>
        <ol className="steps-j">
          {STEPS.map((s, i) => (
            <li key={s.title} className="sr" style={{ '--i': i }}>
              <span className="step-n">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="step-out">
                <Icon name="check" size={14} strokeWidth={3} /> {s.out}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </Stage>
  )
}

/* ---------- 10. About and support ---------- */
function About() {
  return (
    <Stage id="about" aria-labelledby="about-title">
      <div className="frost">
        <div className="j-split j-split-top">
          <div className="j-copy">
            <Kicker>10 · About {SITE.name}</Kicker>
            <h2 id="about-title" className="j-title" aria-label="RFID for the jewellery trade, from one supplier.">
              <Mark text="RFID for the jewellery trade, _from one supplier._" />
            </h2>
            <p className="j-text">
              We are based in Ahmedabad, Gujarat. We supply jewellery RFID tags, label printers and readers, and we
              design and install the complete counting and billing system around them, with our own mobile application
              and integration into the {SITE.erpName} jewellery ERP.
            </p>
            <a href="#contact" className="btn btn-primary btn-lg btn-glow">
              Book a showroom survey <Icon name="arrow" size={18} />
            </a>
          </div>
          <ul className="sup-list" id="support" aria-label="Service and support">
            {SUPPORT.map((s, i) => (
              <li key={s.title} className="sr" style={{ '--i': i }}>
                <span className="sup-icon">
                  <Icon name={s.icon} size={20} strokeWidth={1.6} />
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Stage>
  )
}

/* ---------- 11. Enquiry ---------- */
function Enquiry() {
  return (
    <section className="stage stage-flow stage-enquiry" id="enquiry" data-theme="deep">
      <div className="stage-ui">
        <div className="container">
          <div className="frost">
            <Contact />
          </div>
        </div>
      </div>
    </section>
  )
}

export function Journey() {
  useSmoothScroll()
  return (
    <>
      <SceneMount />
      <Hud />
      <main className="journey">
        <Intro />
        <Tag />
        <Count />
        <Bill />
        <Software />
        <Why />
        <Products />
        <Solutions />
        <TagGuide />
        <Process />
        <About />
        <Enquiry />
      </main>
    </>
  )
}
