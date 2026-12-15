import { useEffect, useRef, useState } from 'react'
import { Icon } from '../components/Icons.jsx'
import { Contact } from '../components/Contact.jsx'
import { INDUSTRIES, PRODUCTS, STATS_BAND, STEPS, SUPPORT, TAG_GUIDE, WHY } from '../data.js'
import { SITE } from '../config.js'
import { useQuote } from '../quote.jsx'
import { Scene } from './Scene.jsx'
import { Bubbles } from './Bubbles.jsx'
import { watchProgress } from './useJourney.js'
import { useSmoothScroll } from './useSmoothScroll.js'

/* Visuals inside a pinned stage follow the stage's scroll progress. Where
   the stage is not sticky (phones), the same visual plays once, over 1.8 s,
   when it scrolls into view. Either way --p lands on the visual. */
function useVisualProgress(ref, onProgress) {
  useEffect(() => {
    const el = ref.current
    const stage = el?.closest('.stage')
    if (!el || !stage) return
    const apply = (p) => {
      el.style.setProperty('--p', p.toFixed(3))
      onProgress?.(p)
    }
    const ui = stage.querySelector('.stage-ui')
    if (ui && getComputedStyle(ui).position === 'sticky') return watchProgress(stage, apply)
    let raf = 0
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        const tick = (now) => {
          const u = Math.min(1, (now - t0) / 1800)
          apply(0.1 + 0.7 * (1 - Math.pow(1 - u, 3)))
          if (u < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.45 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [ref, onProgress])
}

/* A heading split into words and letters so each letter can rise out of
   its line on its own. Letters between underscores ("p_i_ece") take the
   light italic accent. The heading keeps its plain text for readers. */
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

const plain = (text) => text.replace(/_/g, '')

/* One screen of the journey. Pinned stages hold their copy in place while
   the backdrop moves; flow stages are ordinary content that scrolls. */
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

/* ---------- 0. Intro ---------- */
function Intro() {
  return (
    <Stage id="top" pin aria-labelledby="hero-title">
      <div className="j-copy j-copy-center">
        <Kicker>RFID for jewellery · Ahmedabad, Gujarat</Kicker>
        <h1 id="hero-title" className="j-title" aria-label="From tray to bill, every piece counted.">
          <Mark text="From tray to bill," />
          <br />
          <Mark text="every p_i_ece c_o_unted." />
        </h1>
        <p className="j-text">
          Journey into the DataCare way of counting a showroom: one tag on every piece, a reader over every tray, and the
          bill filled from the tag.
        </p>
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
          <Mark text="One t_a_g per piece." />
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
  useVisualProgress(ref, (p) => {
    const u = Math.min(1, Math.max(0, (p - 0.1) / 0.6))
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
          <Mark text="A full tray in s_e_conds." />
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

function Bill() {
  const ref = useRef(null)
  useVisualProgress(ref)
  return (
    <Stage id="bill" theme="light" pin aria-labelledby="bill-title">
      <div className="j-split">
        <div className="j-copy">
          <Kicker>03 · The bill</Kicker>
          <h2 id="bill-title" className="j-title" aria-label="Place it on the counter. The bill fills itself.">
          <Mark text="Place it on the counter. The bill fills i_t_self." />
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
                <strong>2</strong>
              </div>
              <div className="erp-kpi">
                <span>Gross weight</span>
                <strong>17.230 g</strong>
              </div>
              <div className="erp-kpi">
                <span>Total</span>
                <strong>₹ 1,51,200</strong>
              </div>
              <div className="erp-kpi">
                <span>Tag status</span>
                <strong className="ok-text">Removed</strong>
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
  const [screen, setScreen] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setScreen((s) => (s + 1) % SCREENS.length), 2800)
    return () => clearInterval(id)
  }, [])
  const s = SCREENS[screen]
  return (
    <Stage id="software" theme="deep" pin aria-labelledby="software-title">
      <div className="j-split j-split-rev">
        <div className="j-copy">
          <Kicker>04 · The software</Kicker>
          <h2 id="software-title" className="j-title" aria-label="Counted on a handheld. Synced with the ERP.">
          <Mark text="Counted on a handheld. Synced with the E_R_P." />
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
          <div className="phone">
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
  const badges = WHY.map((w) => w.title)
  return (
    <Stage id="why" pin aria-labelledby="why-title">
      <div className="j-copy j-copy-center">
        <Kicker>05 · Why showrooms switch</Kicker>
        <h2 id="why-title" className="j-title" aria-label="Tested on your own pieces first.">
          <Mark text="Tested on your own pieces f_i_rst." />
        </h2>
        <p className="j-text">
          At the survey we tag a few of your rings, chains and bangles and sweep your own trays, so you see the count
          before you buy anything.
        </p>
      </div>
      <dl className="j-stats">
        {STATS_BAND.map((s, i) => (
          <div key={s.label} style={{ '--i': i }}>
            <dt>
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

function Products() {
  return (
    <Stage id="products" theme="deep" aria-labelledby="products-title">
      <div className="j-copy j-copy-center">
        <Kicker>06 · What we supply</Kicker>
        <h2 id="products-title" className="j-title j-title-sm" aria-label="Everything from one supplier.">
          <Mark text="Everything from one s_u_pplier." />
        </h2>
        <p className="j-text">
          Tags, the printer that encodes them, the reader that counts them, and the application that ties it to the
          ERP. Pick what you need and send one enquiry.
        </p>
      </div>
      <ul className="pr-grid">
        {PRODUCTS.map((p, i) => (
          <li key={p.id} className="pr-card" style={{ '--i': i }}>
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
        ))}
      </ul>
    </Stage>
  )
}

/* ---------- 7. Use cases ---------- */
function Solutions() {
  return (
    <Stage id="solutions" aria-labelledby="solutions-title">
      <div className="j-copy j-copy-center">
        <Kicker>07 · Jewellery use cases</Kicker>
        <h2 id="solutions-title" className="j-title j-title-sm" aria-label="Six jobs, one system.">
          <Mark text="Six jobs, one s_y_stem." />
        </h2>
        <p className="j-text">Open a bubble to see where each one is used on your floor.</p>
      </div>
      <Bubbles items={INDUSTRIES} />
    </Stage>
  )
}

/* ---------- 8. Tag guide ---------- */
function TagGuide() {
  return (
    <Stage id="tags" theme="light" aria-labelledby="tags-title">
      <div className="j-copy j-copy-center">
        <Kicker>08 · Tag guide</Kicker>
        <h2 id="tags-title" className="j-title j-title-sm" aria-label="Which tag for which piece.">
          <Mark text="Which tag for which p_i_ece." />
        </h2>
        <p className="j-text">Six label types cover a jewellery showroom. We confirm the mix at the survey.</p>
      </div>
      <ul className="tg-list">
        {TAG_GUIDE.map((t, i) => (
          <li key={t.kind} className="tg-row" style={{ '--i': i }}>
            <img src={t.img} alt="" loading="lazy" />
            <div className="tg-name">
              <h3>{t.name}</h3>
              <span>
                {t.family} · {t.band}
              </span>
            </div>
            <p className="tg-best">{t.best.join(' · ')}</p>
            <p className="tg-note">{t.note}</p>
            <span className="tg-range">{t.range}</span>
          </li>
        ))}
      </ul>
    </Stage>
  )
}

/* ---------- 9. Process ---------- */
function Process() {
  return (
    <Stage id="process" theme="light" aria-labelledby="process-title">
      <div className="j-copy j-copy-center">
        <Kicker>09 · How a project runs</Kicker>
        <h2 id="process-title" className="j-title j-title-sm" aria-label="Survey to go‑live in four steps.">
          <Mark text="Survey to go‑live in four s_t_eps." />
        </h2>
      </div>
      <ol className="steps-j">
        {STEPS.map((s, i) => (
          <li key={s.title} style={{ '--i': i }}>
            <span className="step-n">0{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <span className="step-out">
              <Icon name="check" size={14} strokeWidth={3} /> {s.out}
            </span>
          </li>
        ))}
      </ol>
    </Stage>
  )
}

/* ---------- 10. About and support ---------- */
function About() {
  return (
    <Stage id="about" aria-labelledby="about-title">
      <div className="j-split j-split-top">
        <div className="j-copy">
          <Kicker>10 · About {SITE.name}</Kicker>
          <h2 id="about-title" className="j-title" aria-label="A better count starts here.">
          <Mark text="A better c_o_unt starts here." />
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
            <li key={s.title} style={{ '--i': i }}>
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
    </Stage>
  )
}

/* ---------- 11. Enquiry ---------- */
function Enquiry() {
  return (
    <section className="stage stage-flow stage-enquiry" id="enquiry" data-theme="deep">
      <div className="stage-ui">
        <Contact />
      </div>
    </section>
  )
}

export function Journey() {
  useSmoothScroll()
  return (
    <>
      <Scene />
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
