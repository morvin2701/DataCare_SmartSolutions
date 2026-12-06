import { useEffect, useRef, useState } from 'react'
import { Icon, Logo, ProductArt } from './Icons.jsx'
import { Reveal, SectionHead, useInView } from './Reveal.jsx'
import { COMPARE, FAQS, INDUSTRIES, PILLARS, PRODUCTS, STEPS } from '../data.js'
import { SITE } from '../config.js'
import { useQuote } from '../quote.jsx'
import { useTilt } from '../hooks.js'

/* ---------- Products ---------- */

function AddButton({ id, label = 'Add to quote' }) {
  const { has, toggle, add } = useQuote()
  const added = has(id)
  return (
    <button
      type="button"
      className={`btn btn-small ${added ? 'btn-added' : 'btn-outline'}`}
      aria-pressed={added}
      onClick={() => (added ? toggle(id) : add(id))}
    >
      <Icon name={added ? 'check' : 'plus'} size={15} />
      {added ? 'Added to quote' : label}
    </button>
  )
}

function ProductCard({ p, index }) {
  const ref = useTilt({ max: 6 })
  return (
    <article className="product-card tilt" ref={ref}>
      <div className="product-art">
        <span className="product-tag">{p.tag}</span>
        <span className="product-index" aria-hidden="true">
          0{index + 1}
        </span>
        <ProductArt name={p.art} />
      </div>
      <div className="product-body">
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        <ul className="facts">
          {p.facts.map((f) => (
            <li key={f}>
              <Icon name="check" size={14} /> {f}
            </li>
          ))}
        </ul>
      </div>
      <div className="product-foot">
        <span className="price">Price on request</span>
        <AddButton id={p.id} />
      </div>
    </article>
  )
}

export function Products() {
  return (
    <section className="section" id="products" aria-labelledby="products-title">
      <div className="container">
        <SectionHead
          id="products-title"
          eyebrow="What we supply"
          title="Tags, printers and readers for jewellery"
          text="Everything needed to tag every piece, print its label, and count trays in seconds. Pick what you need and send one enquiry."
        >
          <a href="#contact" className="link-arrow">
            Request a quote <Icon name="arrow" size={16} />
          </a>
        </SectionHead>

        <div className="product-grid">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.id} className="product-slot" delay={i * 90}>
              <ProductCard p={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Software: mobile app + ERP ---------- */

const APP_SCREENS = [
  { title: 'Count', rows: ['Tray 1 · Rings', 'Tray 2 · Chains', 'Tray 3 · Bangles'], values: ['48 / 48', '36 / 36', '23 / 24'] },
  { title: 'Missing', rows: ['Bangle B-0217', 'Last seen', 'Checked by'], values: ['Tray 3', 'Today 10:40', 'Priya'] },
  { title: 'Find piece', rows: ['Ring R-1042', 'Signal', 'Location'], values: ['Found', 'Strong', 'Tray 1'] },
]

const FLOW = [
  { icon: 'clipboard', title: 'Mobile application', text: 'Count trays, flag missing pieces, find a piece and run group audits on an Android handheld. No training beyond a ten-minute walkthrough.' },
  { icon: 'sync', title: 'Live sync', text: 'Every read is sent to the server as it happens. When the network drops, reads queue on the device and sync when it returns.' },
  { icon: 'laptop', title: `${SITE.erpName} jewellery ERP`, text: 'Pieces are tagged at purchase entry, counted against stock and billed from the tag. Nothing is retyped and nothing is missed.' },
]

/* Rows of the ERP window. "hot" says which rows light up for each app screen. */
const ERP_ROWS = [
  { item: 'Tray 1 · Rings', stock: 48, counted: 48, hot: [2] },
  { item: 'Tray 2 · Chains', stock: 36, counted: 36, hot: [] },
  { item: 'Tray 3 · Bangles', stock: 24, counted: 23, hot: [1] },
  { item: 'Vault bag V-07', stock: 120, counted: 120, hot: [] },
]

export function Software() {
  const [screen, setScreen] = useState(0)
  const [ref, inView] = useInView({ threshold: 0.2 })

  useEffect(() => {
    if (!inView) return
    const id = setInterval(() => setScreen((s) => (s + 1) % APP_SCREENS.length), 2800)
    return () => clearInterval(id)
  }, [inView])

  const s = APP_SCREENS[screen]

  return (
    <section className="section section-navy section-software" id="software" aria-labelledby="software-title" ref={ref}>
      <div className="container">
        <SectionHead
          light
          id="software-title"
          eyebrow="Mobile application and ERP integration"
          title={`Counts go straight into ${SITE.erpName}`}
          text="Hardware on its own only collects numbers. Our application puts tray counting, missing analysis and billing in your staff's hands, and every read lands in the jewellery ERP you already run."
        />

        <Reveal className="stage" delay={80}>
          <span className="stage-label stage-label-1">
            <b>01</b> On the counter
          </span>
          <span className="stage-label stage-label-2">
            <b>02</b> In the ERP
          </span>

          {/* 1. The handheld application */}
          <div className="stage-phone">
            <div className="phone">
              <div className="phone-notch" />
              <div className="phone-screen">
                <div className="phone-head">
                  <span className="phone-logo">DC</span>
                  <span>{SITE.name}</span>
                </div>
                <div className="phone-tabs" role="tablist" aria-label="Mobile application screens">
                  {APP_SCREENS.map((x, i) => (
                    <button
                      key={x.title}
                      type="button"
                      role="tab"
                      aria-selected={i === screen}
                      className={i === screen ? 'is-active' : ''}
                      onClick={() => setScreen(i)}
                    >
                      {x.title}
                    </button>
                  ))}
                </div>
                <div className="phone-body" key={screen}>
                  <p className="phone-title">{s.title}</p>
                  {s.rows.map((r, i) => (
                    <div className="phone-row" key={r} style={{ '--i': i }}>
                      <span>{r}</span>
                      <strong>{s.values[i]}</strong>
                    </div>
                  ))}
                  <div className="phone-sync">
                    <Icon name="sync" size={14} className="spin" /> Synced with {SITE.erpName}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. The link between them */}
          <div className="stage-link" aria-hidden="true">
            <span className="stage-wire">
              <i />
              <i />
              <i />
            </span>
            <span className="stage-pill">
              <Icon name="sync" size={13} className="spin" /> Live sync
            </span>
          </div>

          {/* 3. The ERP window */}
          <div className="stage-erp">
            <div className="erp-window">
              <div className="erp-bar-top">
                <span className="erp-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="erp-title">{SITE.erpName} · Opening tally · Counter 1</span>
                <span className="erp-live">
                  <span className="erp-dot" /> Live
                </span>
              </div>
              <table className="erp-table">
                <thead>
                  <tr>
                    <th>Location</th>
                    <th>Stock</th>
                    <th>Counted</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {ERP_ROWS.map((r) => {
                    const diff = r.stock - r.counted
                    return (
                      <tr key={r.item} className={r.hot.includes(screen) ? 'is-hot' : ''}>
                        <td>{r.item}</td>
                        <td>{r.stock}</td>
                        <td>{r.counted}</td>
                        <td>
                          {diff === 0 ? (
                            <span className="erp-status ok">
                              <Icon name="check" size={14} strokeWidth={3} /> Matched
                            </span>
                          ) : (
                            <span className="erp-status warn">
                              <Icon name="search" size={12} /> {diff} missing
                            </span>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
              <div className="erp-foot">
                <div className="erp-kpi">
                  <span>Pieces in stock</span>
                  <strong>12,480</strong>
                </div>
                <div className="erp-kpi">
                  <span>Counted today</span>
                  <strong>12,478</strong>
                </div>
                <div className="erp-kpi">
                  <span>Missing</span>
                  <strong className="warn">2</strong>
                </div>
                <div className="erp-kpi">
                  <span>Audit progress</span>
                  <span className="erp-progress">
                    <i />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <ol className="flow">
          {FLOW.map((f, i) => (
            <Reveal as="li" key={f.title} delay={160 + i * 110}>
              <span className="flow-icon">
                <Icon name={f.icon} size={22} />
              </span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="software-cta" delay={480}>
          <a href="#contact" className="btn btn-light">
            Ask about integration <Icon name="arrow" size={18} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Solutions by industry ---------- */

export function Solutions() {
  return (
    <section className="section section-tint" id="solutions" aria-labelledby="solutions-title">
      <div className="container">
        <SectionHead
          id="solutions-title"
          eyebrow="Jewellery use cases"
          title="One system for the showroom, the vault and the karigar"
          text="Every piece carries a tag from purchase entry to billing. Here is what that changes day to day."
        />

        {/* Before and after, paired row by row. */}
        <Reveal className="compare" delay={60}>
          <div className="compare-head compare-head-without">
            <span className="compare-mark is-x">
              <Icon name="x" size={14} strokeWidth={3} />
            </span>
            Without RFID
          </div>
          <div className="compare-head compare-head-mid" aria-hidden="true" />
          <div className="compare-head compare-head-with">
            <span className="compare-mark is-ok">
              <Icon name="check" size={14} strokeWidth={3} />
            </span>
            With RFID
          </div>
          {COMPARE.map((row, i) => (
            <div className="compare-row" key={row.gain} style={{ '--i': i }}>
              <p className="compare-without">
                <span className="compare-mark is-x">
                  <Icon name="x" size={14} strokeWidth={3} />
                </span>
                {row.without}
              </p>
              <span className="compare-arrow" aria-hidden="true">
                <Icon name="arrow" size={16} />
              </span>
              <p className="compare-with">
                <span className="compare-mark is-ok">
                  <Icon name="check" size={14} strokeWidth={3} />
                </span>
                <span>
                  {row.with}
                  <em className="compare-gain">{row.gain}</em>
                </span>
              </p>
            </div>
          ))}
        </Reveal>

        <div className="industry-grid">
          {INDUSTRIES.map((x, i) => (
            <Reveal key={x.title} as="article" className="industry" delay={i * 70}>
              <span className="industry-index" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="industry-icon">
                <Icon name={x.icon} size={26} strokeWidth={1.5} />
              </span>
              <span className="industry-where">{x.where}</span>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="industry-cta" delay={120}>
          <a href="#contact" className="btn btn-primary">
            Book a showroom survey <Icon name="arrow" size={18} />
          </a>
          <span>We visit, test tags on your own pieces and quote the full system.</span>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Process ---------- */

export function Process() {
  const [ref, inView] = useInView({ threshold: 0.300 })
  return (
    <section className="section" id="process" aria-labelledby="process-title">
      <div className="container">
        <SectionHead
          id="process-title"
          eyebrow="How a project runs"
          title="From the first visit to a working system, in four steps"
          text="We handle everything: the showroom survey, the tags and hardware, the software and the training. Annual maintenance contracts keep it running afterwards."
        />
        <ol className={`steps ${inView ? 'in' : ''}`} ref={ref}>
          {STEPS.map((s, i) => (
            <li key={s.title} style={{ '--i': i }}>
              <span className="step-node">{i + 1}</span>
              <div className="step-card">
                <span className="step-icon">
                  <Icon name={s.icon} size={24} strokeWidth={1.6} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="step-out">
                  <Icon name="check" size={14} strokeWidth={3} />
                  <span>
                    <small>You get</small>
                    {s.out}
                  </span>
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- About ---------- */

const STATS = [
  { n: 'One', label: 'supplier for tags, hardware and software' },
  { n: '4', label: 'step process, survey to training' },
  { n: 'AMC', label: 'annual maintenance after go-live' },
]

const GLANCE = [
  { icon: 'pin', label: 'Based in', value: 'Bopal, Ahmedabad, Gujarat' },
  { icon: 'ring', label: 'Built for', value: 'Jewellery showrooms and manufacturers' },
  { icon: 'laptop', label: 'Software', value: `Counting application and ${SITE.erpName} ERP` },
  { icon: 'shield', label: 'After go-live', value: 'Annual maintenance contracts and spares' },
]

export function About() {
  return (
    <section className="section section-tint" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div>
          <SectionHead
            id="about-title"
            eyebrow="About DataCare Smart Solutions"
            title="RFID for the jewellery trade, from one supplier"
            text={`${SITE.name} is based in Ahmedabad, Gujarat. We supply jewellery RFID tags, label printers and readers, and we design and install the complete counting and billing system around them, with our own mobile application and integration into the ${SITE.erpName} jewellery ERP, for showrooms and manufacturers that want to know every piece is where it should be.`}
          />
          <div className="pillars">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} className="pillar" delay={i * 90}>
                <span className="pillar-icon">
                  <Icon name={p.icon} size={22} strokeWidth={1.6} />
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="about-aside" from="right" delay={150}>
          <div className="glance">
            <div className="glance-head">
              <Logo reversed />
              <span className="glance-tag">At a glance</span>
            </div>
            <ul className="glance-list">
              {GLANCE.map((g) => (
                <li key={g.label}>
                  <span className="glance-icon">
                    <Icon name={g.icon} size={18} strokeWidth={1.7} />
                  </span>
                  <span>
                    <small>{g.label}</small>
                    {g.value}
                  </span>
                </li>
              ))}
            </ul>
            <a className="glance-mail" href={`mailto:${SITE.email}`}>
              <Icon name="mail" size={18} />
              <span>
                <small>Write to us</small>
                {SITE.email}
              </span>
              <Icon name="arrow" size={16} className="glance-arrow" />
            </a>
          </div>
          <dl className="stats">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt>{s.n}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- FAQ ---------- */

function FaqItem({ q, a, open, onToggle, index }) {
  const bodyRef = useRef(null)
  return (
    <div className={`faq ${open ? 'is-open' : ''}`}>
      <h3>
        <button
          type="button"
          id={`faq-q-${index}`}
          aria-expanded={open}
          aria-controls={`faq-a-${index}`}
          onClick={onToggle}
        >
          <span>{q}</span>
          <Icon name="chevron" size={20} className="faq-chevron" />
        </button>
      </h3>
      <div
        id={`faq-a-${index}`}
        role="region"
        aria-labelledby={`faq-q-${index}`}
        className="faq-body"
        style={{ maxHeight: open ? `${bodyRef.current?.scrollHeight ?? 400}px` : 0 }}
      >
        <p ref={bodyRef}>{a}</p>
      </div>
    </div>
  )
}

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <SectionHead
          id="faq-title"
          eyebrow="Questions and answers"
          title="Common questions from jewellers"
          text="Plain answers for showrooms new to RFID. Ask us anything else at the survey."
        />
        <Reveal className="faq-list" delay={100}>
          {FAQS.map((f, i) => (
            <FaqItem key={f.q} index={i} {...f} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
