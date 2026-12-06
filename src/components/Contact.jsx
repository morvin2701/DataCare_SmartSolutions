import { useState } from 'react'
import { Icon } from './Icons.jsx'
import { Reveal, SectionHead } from './Reveal.jsx'
import { QUOTE_ITEMS, TRACK_OPTIONS } from '../data.js'
import { SITE, hasPhone, hasWhatsapp, whatsappLink } from '../config.js'
import { useQuote } from '../quote.jsx'

function Field({ label, children }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  )
}

export function Contact() {
  const { items, toggle } = useQuote()
  const [track, setTrack] = useState([])
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const toggleTrack = (t) => setTrack((l) => (l.includes(t) ? l.filter((x) => x !== t) : [...l, t]))

  const summary = (f) =>
    [
      `Name: ${f.get('name')}`,
      `Company: ${f.get('company') || '-'}`,
      `Phone: ${f.get('phone')}`,
      `Email: ${f.get('email') || '-'}`,
      `Wants to track: ${track.join(', ') || '-'}`,
      `Products: ${items.map((id) => QUOTE_ITEMS.find((q) => q.id === id)?.label).join(', ') || '-'}`,
      `Notes: ${f.get('notes') || '-'}`,
    ].join('\n')

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const f = new FormData(form)
    if (f.get('website')) return // honeypot
    setError('')

    if (!SITE.formEndpoint) {
      const subject = encodeURIComponent(`RFID enquiry from ${f.get('name')}`)
      window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${encodeURIComponent(summary(f))}`
      setStatus('mail')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(SITE.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: f.get('name'),
          company: f.get('company'),
          phone: f.get('phone'),
          email: f.get('email'),
          track,
          products: items,
          notes: f.get('notes'),
          message: summary(f),
        }),
      })
      if (!res.ok) throw new Error(`Request failed (${res.status})`)
      setStatus('sent')
      form.reset()
    } catch (err) {
      setStatus('idle')
      setError('Sorry, the enquiry could not be sent. Please email us directly or try again.')
    }
  }

  return (
    <section className="section section-contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHead
          id="contact-title"
          eyebrow="Request a quote"
          title="Tell us about your showroom"
          text="Send your requirement and we reply with the right tags and hardware, the software setup and a quotation."
        />

        <div className="contact-grid">
          <Reveal as="form" className="quote-form" onSubmit={onSubmit} noValidate={false} delay={80}>
            <div className="field-row">
              <Field label="Your name">
                <input name="name" type="text" autoComplete="name" placeholder="Full name" required />
              </Field>
              <Field label="Company">
                <input name="company" type="text" autoComplete="organization" placeholder="Company name" />
              </Field>
            </div>
            <div className="field-row">
              <Field label="Phone">
                <input name="phone" type="tel" autoComplete="tel" placeholder="Mobile number" required />
              </Field>
              <Field label="Email">
                <input name="email" type="email" autoComplete="email" placeholder="name@company.com" />
              </Field>
            </div>

            <fieldset className="chips-group">
              <legend>What do you want to count?</legend>
              <div className="chips">
                {TRACK_OPTIONS.map((t) => (
                  <label key={t} className={`chip ${track.includes(t) ? 'is-on' : ''}`}>
                    <input type="checkbox" checked={track.includes(t)} onChange={() => toggleTrack(t)} />
                    {t}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="chips-group">
              <legend>Products you need</legend>
              <div className="chips">
                {QUOTE_ITEMS.map((q) => (
                  <label key={q.id} className={`chip ${items.includes(q.id) ? 'is-on' : ''}`}>
                    <input type="checkbox" checked={items.includes(q.id)} onChange={() => toggle(q.id)} />
                    {q.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <Field label="Anything else we should know?">
              <textarea name="notes" rows={4} placeholder="Quantities, label sizes, existing software" />
            </Field>

            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />

            <div className="form-actions">
              <button type="submit" className="btn btn-primary btn-lg" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send enquiry'} <Icon name="arrow" size={18} />
              </button>
              {hasWhatsapp && (
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-arrow">
                  <Icon name="chat" size={16} /> or chat on WhatsApp
                </a>
              )}
            </div>

            <p className="form-status" role="status" aria-live="polite">
              {status === 'sent' && 'Thank you. Your enquiry has been sent; we will reply shortly.'}
              {status === 'mail' && 'Your email app should open with the enquiry filled in. If it did not, write to us at ' + SITE.email + '.'}
              {error}
            </p>
          </Reveal>

          <Reveal className="contact-aside" from="right" delay={160}>
            <ul className="contact-list">
              <li>
                <Icon name="pin" size={20} />
                <div>
                  <strong>Office</strong>
                  <address>
                    {SITE.addressLines.map((l) => (
                      <span key={l}>{l}</span>
                    ))}
                  </address>
                </div>
              </li>
              <li>
                <Icon name="mail" size={20} />
                <div>
                  <strong>Email</strong>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </div>
              </li>
              <li>
                <Icon name="phone" size={20} />
                <div>
                  <strong>Phone and WhatsApp</strong>
                  {hasPhone ? <a href={`tel:${SITE.phone}`}>{SITE.phone}</a> : <span className="muted">Available on request by email</span>}
                </div>
              </li>
              <li>
                <Icon name="clock" size={20} />
                <div>
                  <strong>Working hours</strong>
                  <span className="muted">{SITE.hours || 'Monday to Saturday, business hours'}</span>
                </div>
              </li>
              <li>
                <Icon name="globe" size={20} />
                <div>
                  <strong>Website</strong>
                  <a href={SITE.url}>{SITE.url.replace('https://', '')}</a>
                </div>
              </li>
            </ul>
            <div className="map">
              <iframe
                title="Map: DataCare Smart Solutions, Shivam Trade Center, Bopal, Ahmedabad"
                src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
