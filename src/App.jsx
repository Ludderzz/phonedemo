import { useState, useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import {
  Smartphone, Laptop, Unlock, Shield, CreditCard,
  MapPin, ChevronRight, Menu, X, Phone,
  Wrench, ArrowRight, Zap, RotateCcw, MessageCircle,
  CheckCircle, AlertCircle, HelpCircle, ChevronDown,
  Battery, Wifi, Droplets, Monitor, Cpu, Calculator,
  Clock, Star, BadgeCheck, Send
} from 'lucide-react'

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }
})

/* ── DATA ─────────────────────────────────────── */
const services = [
  { icon: Smartphone, label: 'Phone & Tablet Repairs', desc: 'Screen replacements, battery swaps, water damage & more — same-day service available.', color: '#E8481C' },
  { icon: Laptop,     label: 'Laptop & PC Repairs',    desc: 'Hardware faults, overheating, broken screens, and full diagnostics.', color: '#2B5CE6' },
  { icon: Unlock,     label: 'Unlocking',              desc: 'Unlock any device from any network, fast and guaranteed.', color: '#C9A84C' },
  { icon: Zap,        label: 'Software Work',          desc: 'OS reinstalls, virus removal, factory resets and data recovery.', color: '#1DB89A' },
  { icon: Shield,     label: 'Insurance',              desc: 'Protect your device with our tailored gadget insurance plans.', color: '#9B59B6' },
  { icon: CreditCard, label: 'Finance Options',        desc: 'Spread the cost of repairs or purchases with 0% interest options.', color: '#E91E8C' },
]

const stats = [
  { value: '50+',  label: 'UK Stores' },
  { value: '200K+',label: 'Repairs Done' },
  { value: '4.8★', label: 'Average Rating' },
  { value: '15min',label: 'Avg Repair Time' },
]

const testimonials = [
  { name: 'Sarah M.', location: 'London',     text: 'Got my screen replaced in 20 minutes. Incredible service and really fair pricing.', stars: 5 },
  { name: 'James T.', location: 'Manchester', text: 'They recovered all my photos from a water-damaged phone I thought was gone forever.', stars: 5 },
  { name: 'Priya K.', location: 'Birmingham', text: 'Best phone shop in town. Staff are knowledgeable and honest. Won\'t go anywhere else.', stars: 5 },
]

const regions = ['London & South East', 'North of England', 'Midlands', 'South West', 'Wales']

const brands = [
  { name: 'Apple',   emoji: '🍎' },
  { name: 'Samsung', emoji: '📱' },
  { name: 'Google',  emoji: '🔍' },
  { name: 'Huawei',  emoji: '🔶' },
  { name: 'OnePlus', emoji: '1️⃣' },
  { name: 'Sony',    emoji: '🎮' },
  { name: 'Xiaomi',  emoji: '⚡' },
  { name: 'Nokia',   emoji: '📡' },
  { name: 'Motorola',emoji: '〽️' },
  { name: 'LG',      emoji: '🌀' },
]

const priceGuide = {
  'iPhone': {
    'Screen Repair':      { min: 49,  max: 129 },
    'Battery Replacement':{ min: 29,  max: 59  },
    'Water Damage':       { min: 39,  max: 89  },
    'Charging Port':      { min: 29,  max: 49  },
    'Camera Repair':      { min: 39,  max: 79  },
  },
  'Samsung': {
    'Screen Repair':      { min: 39,  max: 149 },
    'Battery Replacement':{ min: 25,  max: 49  },
    'Water Damage':       { min: 35,  max: 79  },
    'Charging Port':      { min: 25,  max: 45  },
    'Camera Repair':      { min: 35,  max: 69  },
  },
  'iPad / Tablet': {
    'Screen Repair':      { min: 59,  max: 199 },
    'Battery Replacement':{ min: 39,  max: 79  },
    'Water Damage':       { min: 49,  max: 99  },
    'Charging Port':      { min: 35,  max: 55  },
    'Camera Repair':      { min: 45,  max: 89  },
  },
  'Laptop': {
    'Screen Repair':      { min: 79,  max: 249 },
    'Battery Replacement':{ min: 49,  max: 99  },
    'Water Damage':       { min: 59,  max: 149 },
    'Charging Port':      { min: 39,  max: 79  },
    'Keyboard Repair':    { min: 49,  max: 119 },
  },
  'Other Android': {
    'Screen Repair':      { min: 29,  max: 99  },
    'Battery Replacement':{ min: 19,  max: 39  },
    'Water Damage':       { min: 29,  max: 69  },
    'Charging Port':      { min: 19,  max: 39  },
    'Camera Repair':      { min: 25,  max: 55  },
  },
}

const diagnosticQuestions = [
  {
    id: 'symptom',
    question: 'What is the main problem?',
    icon: AlertCircle,
    options: [
      { label: 'Cracked / Black Screen', value: 'screen',   icon: Monitor },
      { label: 'Won\'t Charge / Power On', value: 'power',   icon: Battery },
      { label: 'Water Damage',            value: 'water',   icon: Droplets },
      { label: 'Slow / Freezing',         value: 'software',icon: Cpu },
      { label: 'No Wi-Fi / Signal',       value: 'network', icon: Wifi },
      { label: 'Other Issue',             value: 'other',   icon: Wrench },
    ]
  }
]

const diagnosticResults = {
  screen:   { title: 'Screen Damage Detected', urgency: 'Medium', fix: 'Screen replacement or OLED repair. Usually done same-day.', timeEst: '20–45 mins', priceRange: '£29–£199', severity: 'warning' },
  power:    { title: 'Power / Charging Issue', urgency: 'High',   fix: 'Could be battery, charging port, or motherboard. Free diagnosis on arrival.', timeEst: '30–60 mins', priceRange: '£19–£89', severity: 'error' },
  water:    { title: 'Water Damage',           urgency: 'Urgent', fix: 'Bring it in immediately — power off the device. The sooner we treat it the better.', timeEst: '1–3 hours', priceRange: '£29–£149', severity: 'error' },
  software: { title: 'Software / Performance', urgency: 'Low',    fix: 'Factory reset, OS reinstall, or storage clean — quick turnaround.', timeEst: '45–90 mins', priceRange: '£19–£59', severity: 'success' },
  network:  { title: 'Connectivity Issue',     urgency: 'Low',    fix: 'Antenna, SIM tray, or software fix. We can diagnose for free.', timeEst: '20–40 mins', priceRange: '£25–£69', severity: 'warning' },
  other:    { title: 'General Fault',          urgency: 'Medium', fix: 'Bring it in and we\'ll run a free full diagnostic to pinpoint the issue.', timeEst: 'Free check', priceRange: 'TBC after diagnosis', severity: 'warning' },
}

const faqs = [
  { q: 'How long does a typical repair take?',            a: "Most screen and battery repairs are done in 15\u201345 minutes. Complex jobs like water damage or motherboard work can take 1\u20133 hours. We'll give you an honest estimate before starting." },
  { q: 'Do you offer a warranty on repairs?',             a: 'Yes — all repairs come with a 90-day warranty on parts and labour. If the same fault recurs, we fix it free of charge.' },
  { q: 'Do I need to book an appointment?',               a: 'No appointment needed. Just walk in to your nearest store. For busy periods we recommend calling ahead, but we accept walk-ins all day.' },
  { q: 'What if my device can\'t be repaired?',           a: 'If we can\'t fix it, you pay nothing for the diagnosis. We can also offer a competitive trade-in or buy price for faulty devices.' },
  { q: 'Do you use genuine parts?',                       a: 'We use high-quality OEM-grade and manufacturer-certified parts depending on the repair and your budget. We\'ll always be upfront about part quality before starting.' },
  { q: 'Can you recover data from a broken device?',      a: 'In most cases, yes. Our data recovery service can extract photos, contacts and files from water-damaged, broken or locked devices. Success rates vary — we\'ll assess it for free.' },
  { q: 'Do you offer business or bulk repair accounts?',  a: 'Yes! We offer business accounts with priority service, bulk pricing, and dedicated account managers. Get in touch through our Business Solutions page.' },
]

/* ── COMPONENTS ────────────────────────────────── */

function Nav() {
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()
  const bg = useTransform(scrollY, [0, 80], ['rgba(250,250,247,0)', 'rgba(250,250,247,0.97)'])
  const shadow = useTransform(scrollY, [0, 80], ['0 0 0 0 rgba(0,0,0,0)', '0 2px 20px rgba(0,0,0,0.08)'])
  const navLinks = ['Repairs & Services', 'Price Estimator', 'Store Locator', 'Business Solutions', 'About']
  return (
    <>
      <motion.nav style={{ background: bg, boxShadow: shadow }} className="nav-bar">
        <div className="nav-inner">
          <motion.div className="nav-wordmark" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <span className="wordmark-icon"><Wrench size={18}/></span>
            <span className="wordmark-text">Phone<strong>Fix</strong></span>
          </motion.div>
          <div className="nav-links-desktop">
            {navLinks.map(l => <a key={l} href="#" className="nav-link">{l}</a>)}
          </div>
          <div className="nav-actions">
            <a href="#" className="btn-nav-cta">Get a Quote</a>
            <button onClick={() => setOpen(true)} className="nav-burger"><Menu size={22}/></button>
          </div>
        </div>
      </motion.nav>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 300 }}>
            <button onClick={() => setOpen(false)} className="mobile-close"><X size={24}/></button>
            <div className="mobile-links">
              {navLinks.map((l, i) => (
                <motion.a key={l} href="#" className="mobile-link" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 + 0.1 }}>{l}</motion.a>
              ))}
            </div>
            <a href="#" className="btn-mobile-cta">Get a Quote <ArrowRight size={18}/></a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 120])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  return (
    <section ref={ref} className="hero">
      <motion.div className="hero-bg" style={{ y }}>
        <div className="hero-gradient"/>
        <div className="hero-grid"/>
      </motion.div>
      <motion.div className="hero-content" style={{ opacity }}>
        <motion.div className="hero-badge" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
          <Zap size={14}/> UK's #1 Phone Repair Network
        </motion.div>
        <motion.h1 className="hero-title" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
          Buy.<br/>Sell.<br/><span className="hero-accent">Revive.</span>
        </motion.h1>
        <motion.p className="hero-sub" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}>
          Same-day repairs across 50+ UK stores. Expert technicians. Fair prices. No nonsense.
        </motion.p>
        <motion.div className="hero-buttons" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45 }}>
          <a href="#estimator" className="btn-primary">Get a Price <Calculator size={18}/></a>
          <a href="#diagnostic" className="btn-secondary">Check My Device <Zap size={18}/></a>
        </motion.div>
        <motion.div className="hero-features" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.6 }}>
          {['Same-day Service', 'Price Match Guarantee', '90-day Warranty'].map(f => (
            <span key={f} className="hero-feature-tag">✓ {f}</span>
          ))}
        </motion.div>
      </motion.div>
      <motion.div className="hero-phone-visual" initial={{ opacity: 0, x: 60, rotate: 8 }} animate={{ opacity: 1, x: 0, rotate: 2 }} transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
        <div className="phone-mockup">
          <div className="phone-screen">
            <div className="phone-notch"/>
            <div className="phone-status-bar"><span>9:41</span><span>●●●</span></div>
            <div className="phone-app-grid">
              {['📱','🔧','⚡','🔓','🛡️','💳','📍','⭐'].map((e, i) => (
                <motion.div key={i} className="phone-app-icon" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.8 + i * 0.06 }}>{e}</motion.div>
              ))}
            </div>
            <div className="phone-card"><Wrench size={16}/><div><div className="phone-card-title">Screen Repair</div><div className="phone-card-sub">Ready in 20 mins</div></div></div>
          </div>
        </div>
        <div className="phone-glow"/>
      </motion.div>
    </section>
  )
}

function Stats() {
  return (
    <section className="stats-band">
      {stats.map((s, i) => (
        <motion.div key={s.label} className="stat-item" {...fade(i * 0.1)}>
          <div className="stat-value">{s.value}</div>
          <div className="stat-label">{s.label}</div>
        </motion.div>
      ))}
    </section>
  )
}

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="section-inner">
        <motion.div className="section-header" {...fade()}>
          <span className="section-tag">What We Do</span>
          <h2 className="section-title">Every service your device needs</h2>
          <p className="section-sub">From cracked screens to complex software issues — our expert technicians handle it all.</p>
        </motion.div>
        <div className="services-grid">
          {services.map((s, i) => (
            <motion.div key={s.label} className="service-card" {...fade(i * 0.1)} whileHover={{ y: -6, transition: { duration: 0.3 } }}>
              <div className="service-icon-wrap" style={{ '--color': s.color }}><s.icon size={26}/></div>
              <h3 className="service-title">{s.label}</h3>
              <p className="service-desc">{s.desc}</p>
              <a href="#" className="service-link">Learn more <ChevronRight size={16}/></a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Brands() {
  return (
    <section className="brands-section">
      <div className="section-inner">
        <motion.div className="section-header" {...fade()}>
          <span className="section-tag">All Devices Welcome</span>
          <h2 className="section-title">We repair every major brand</h2>
          <p className="section-sub">From Apple to Xiaomi, if you own it, we can fix it.</p>
        </motion.div>
        <div className="brands-grid">
          {brands.map((b, i) => (
            <motion.div key={b.name} className="brand-chip" {...fade(i * 0.06)} whileHover={{ scale: 1.08, transition: { duration: 0.2 } }}>
              <span className="brand-emoji">{b.emoji}</span>
              <span className="brand-name">{b.name}</span>
            </motion.div>
          ))}
        </div>
        <motion.div className="brands-footer-note" {...fade(0.5)}>
          <BadgeCheck size={16}/> Don't see your brand? We likely still cover it — just ask in-store.
        </motion.div>
      </div>
    </section>
  )
}

function PriceEstimator() {
  const [device, setDevice] = useState('')
  const [repair, setRepair] = useState('')
  const repairs = device ? Object.keys(priceGuide[device] || {}) : []
  const price = device && repair ? priceGuide[device][repair] : null

  return (
    <section className="estimator-section" id="estimator">
      <div className="section-inner">
        <motion.div className="section-header" {...fade()}>
          <span className="section-tag">Instant Pricing</span>
          <h2 className="section-title">Repair Price Estimator</h2>
          <p className="section-sub">Get a quick ballpark estimate before you visit. Final price confirmed in-store after free diagnosis.</p>
        </motion.div>
        <motion.div className="estimator-card" {...fade(0.1)}>
          <div className="estimator-row">
            <div className="estimator-field">
              <label className="estimator-label"><Smartphone size={16}/> Device Type</label>
              <div className="select-wrap">
                <select className="estimator-select" value={device} onChange={e => { setDevice(e.target.value); setRepair('') }}>
                  <option value="">Select device…</option>
                  {Object.keys(priceGuide).map(d => <option key={d} value={d}>{d}</option>)}
                </select>
                <ChevronDown size={16} className="select-arrow"/>
              </div>
            </div>
            <div className="estimator-field">
              <label className="estimator-label"><Wrench size={16}/> Repair Needed</label>
              <div className="select-wrap">
                <select className="estimator-select" value={repair} onChange={e => setRepair(e.target.value)} disabled={!device}>
                  <option value="">Select repair…</option>
                  {repairs.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
                <ChevronDown size={16} className="select-arrow"/>
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {price ? (
              <motion.div className="estimator-result" key={`${device}-${repair}`}
                initial={{ opacity: 0, scale: 0.95, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
                <div className="result-left">
                  <div className="result-label">Estimated Price</div>
                  <div className="result-price">£{price.min} – £{price.max}</div>
                  <div className="result-note">Final price confirmed after free in-store diagnosis</div>
                </div>
                <div className="result-right">
                  <div className="result-badge"><Clock size={14}/> Same-day available</div>
                  <div className="result-badge"><BadgeCheck size={14}/> 90-day warranty</div>
                  <a href="#" className="btn-result">Book This Repair <ArrowRight size={16}/></a>
                </div>
              </motion.div>
            ) : (
              <motion.div className="estimator-empty" key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Calculator size={32} style={{ opacity: 0.2 }}/>
                <p>Select your device and repair type to see a price estimate</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

function DeviceDiagnostic() {
  const [selected, setSelected] = useState(null)
  const [result, setResult] = useState(null)

  const handleSelect = (val) => {
    setSelected(val)
    setTimeout(() => setResult(diagnosticResults[val]), 300)
  }

  const reset = () => { setSelected(null); setResult(null) }

  const severityColors = { warning: '#C9A84C', error: '#E8481C', success: '#1DB89A' }

  return (
    <section className="diagnostic-section" id="diagnostic">
      <div className="section-inner">
        <motion.div className="section-header" {...fade()}>
          <span className="section-tag">Self-Check Tool</span>
          <h2 className="section-title">Device Diagnostic</h2>
          <p className="section-sub">Answer one question and we'll tell you what's likely wrong and how urgently you need to act.</p>
        </motion.div>
        <motion.div className="diagnostic-card" {...fade(0.1)}>
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div key="questions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -20 }}>
                <div className="diagnostic-q"><AlertCircle size={20}/> What is the main problem with your device?</div>
                <div className="diagnostic-options">
                  {diagnosticQuestions[0].options.map((o, i) => (
                    <motion.button key={o.value} className={`diag-option ${selected === o.value ? 'diag-option--selected' : ''}`}
                      onClick={() => handleSelect(o.value)}
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <o.icon size={20}/>
                      <span>{o.label}</span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div key="result" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                <div className="diag-result">
                  <div className="diag-result-header" style={{ '--sev': severityColors[result.severity] }}>
                    <div className="diag-result-title">{result.title}</div>
                    <div className="diag-urgency-badge" style={{ background: severityColors[result.severity] }}>
                      {result.urgency} Priority
                    </div>
                  </div>
                  <p className="diag-result-fix">{result.fix}</p>
                  <div className="diag-result-meta">
                    <div className="diag-meta-item"><Clock size={14}/> Est. time: <strong>{result.timeEst}</strong></div>
                    <div className="diag-meta-item"><Calculator size={14}/> Price range: <strong>{result.priceRange}</strong></div>
                  </div>
                  <div className="diag-result-actions">
                    <a href="#" className="btn-primary">Book a Repair <ArrowRight size={16}/></a>
                    <button className="btn-secondary" onClick={reset}><RotateCcw size={16}/> Start Again</button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

function HowItWorks() {
  const steps = [
    { icon: MapPin,     num: '01', title: 'Find Your Store',      desc: 'Locate your nearest store across 5 UK regions.' },
    { icon: Phone,      num: '02', title: 'Drop Off Your Device', desc: 'Bring it in — no appointment needed. We\'ll assess it on the spot.' },
    { icon: Wrench,     num: '03', title: 'Expert Repair',        desc: 'Our certified technicians fix it fast using quality parts.' },
    { icon: RotateCcw,  num: '04', title: 'Collect & Go',        desc: 'Pick up your fully repaired device, backed by our 90-day warranty.' },
  ]
  return (
    <section className="how-section">
      <div className="section-inner">
        <motion.div className="section-header" {...fade()}>
          <span className="section-tag">Simple Process</span>
          <h2 className="section-title">Repairs made simple</h2>
        </motion.div>
        <div className="steps-row">
          {steps.map((s, i) => (
            <motion.div key={s.num} className="step-card" {...fade(i * 0.12)}>
              <div className="step-num">{s.num}</div>
              <div className="step-icon"><s.icon size={22}/></div>
              <h4 className="step-title">{s.title}</h4>
              <p className="step-desc">{s.desc}</p>
              {i < steps.length - 1 && <div className="step-arrow"><ArrowRight size={18}/></div>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="section-inner">
        <motion.div className="section-header" {...fade()}>
          <span className="section-tag">Reviews</span>
          <h2 className="section-title">Customers love us</h2>
        </motion.div>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} className="testimonial-card" {...fade(i * 0.15)}>
              <div className="testimonial-stars">{'★'.repeat(t.stars)}</div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.name[0]}</div>
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-location"><MapPin size={12}/> {t.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  const [open, setOpen] = useState(null)
  return (
    <section className="faq-section" id="faq">
      <div className="section-inner">
        <motion.div className="section-header" {...fade()}>
          <span className="section-tag">Got Questions?</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-sub">Everything you need to know before you visit.</p>
        </motion.div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <motion.div key={i} className="faq-item" {...fade(i * 0.07)}>
              <button className={`faq-trigger ${open === i ? 'faq-trigger--open' : ''}`} onClick={() => setOpen(open === i ? null : i)}>
                <span><HelpCircle size={18}/> {f.q}</span>
                <motion.span animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.3 }}>
                  <ChevronDown size={20}/>
                </motion.span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div className="faq-answer"
                    initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                    <p>{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Locations() {
  return (
    <section className="locations-section">
      <div className="section-inner">
        <motion.div className="section-header" {...fade()}>
          <span className="section-tag">Our Network</span>
          <h2 className="section-title">Find us near you</h2>
          <p className="section-sub">50+ stores across the UK, with more opening every month.</p>
        </motion.div>
        <div className="regions-grid">
          {regions.map((r, i) => (
            <motion.a key={r} href="#" className="region-card" {...fade(i * 0.1)} whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}>
              <MapPin size={20}/>
              <span>{r}</span>
              <ChevronRight size={16} className="region-arrow"/>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="cta-section">
      <motion.div className="cta-inner" {...fade()}>
        <div className="cta-glow"/>
        <span className="section-tag" style={{ color: 'var(--accent-light)' }}>Ready?</span>
        <h2 className="cta-title">Your device deserves<br/>a second life.</h2>
        <p className="cta-sub">Walk in or book online. Same-day service at 50+ locations across the UK.</p>
        <div className="cta-buttons">
          <a href="#estimator" className="btn-cta-white">Get a Price Estimate <Calculator size={18}/></a>
          <a href="#diagnostic" className="btn-cta-outline">Check My Device</a>
        </div>
      </motion.div>
    </section>
  )
}

function LiveChat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([{ from: 'agent', text: 'Hi there! 👋 How can we help you today?' }])
  const [input, setInput] = useState('')

  const autoReplies = [
    'Great question! Let me check that for you.',
    'We can definitely help with that. Our nearest store is open until 6pm.',
    'Most repairs are done same-day. Shall I get you booked in?',
    'The price for that starts from £29. Want a full quote?',
  ]

  const send = () => {
    if (!input.trim()) return
    const userMsg = { from: 'user', text: input }
    setMessages(m => [...m, userMsg])
    setInput('')
    setTimeout(() => {
      const reply = autoReplies[Math.floor(Math.random() * autoReplies.length)]
      setMessages(m => [...m, { from: 'agent', text: reply }])
    }, 900)
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div className="chat-window" initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
            <div className="chat-header">
              <div className="chat-header-info">
                <div className="chat-avatar"><Wrench size={16}/></div>
                <div>
                  <div className="chat-agent-name">Support Team</div>
                  <div className="chat-status"><span className="chat-dot"/>Online now</div>
                </div>
              </div>
              <button className="chat-close" onClick={() => setOpen(false)}><X size={18}/></button>
            </div>
            <div className="chat-messages">
              {messages.map((m, i) => (
                <motion.div key={i} className={`chat-bubble chat-bubble--${m.from}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                  {m.text}
                </motion.div>
              ))}
            </div>
            <div className="chat-input-row">
              <input className="chat-input" placeholder="Type a message…" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()}/>
              <button className="chat-send" onClick={send}><Send size={16}/></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button className="chat-fab" onClick={() => setOpen(o => !o)} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
        <AnimatePresence mode="wait">
          {open
            ? <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}><X size={22}/></motion.span>
            : <motion.span key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}><MessageCircle size={22}/></motion.span>
          }
        </AnimatePresence>
        {!open && <span className="chat-fab-label">Live Chat</span>}
      </motion.button>
    </>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-wordmark">
            <span className="wordmark-icon"><Wrench size={18}/></span>
            <span className="wordmark-text">Phone<strong>Fix</strong></span>
          </div>
          <p>The UK's trusted phone repair, buy & sell network. 50+ stores and growing.</p>
          <div className="footer-social">
            <a href="#" className="social-btn">Facebook</a>
            <a href="#" className="social-btn">Twitter</a>
            <a href="#" className="social-btn">Instagram</a>
          </div>
        </div>
        <div className="footer-links-group">
          <div className="footer-col">
            <h4>Services</h4>
            <a href="#">Phone Repairs</a>
            <a href="#">Laptop Repairs</a>
            <a href="#">Unlocking</a>
            <a href="#">Software Work</a>
            <a href="#">Insurance</a>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Franchising</a>
            <a href="#">Business Solutions</a>
            <a href="#">Affiliates</a>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <a href="#faq">FAQ's</a>
            <a href="#">Contact Us</a>
            <a href="#">Store Locator</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>®©2024 PhoneFix Ltd. All rights reserved.</span>
        <span>Built with ♥ in the UK</span>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Nav/>
      <Hero/>
      <Stats/>
      <Services/>
      <Brands/>
      <PriceEstimator/>
      <DeviceDiagnostic/>
      <HowItWorks/>
      <Testimonials/>
      <FAQ/>
      <Locations/>
      <CTA/>
      <Footer/>
      <LiveChat/>
    </>
  )
}
