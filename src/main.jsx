import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Droplets, Menu, PackageCheck, Phone, Truck, X, MessageCircle, Building2, CalendarDays, Store, Sparkles } from 'lucide-react'
import './styles.css'

// Configure your business contact and service area here before publishing.
const BUSINESS = {
  name: 'Aqua Supply Pune',
  whatsapp: '919999999999', // Replace with your WhatsApp number, country code included, no + or spaces.
  phoneDisplay: '+91 99999 99999',
  serviceArea: 'Pune & nearby areas',
  email: 'hello@yourbusiness.in',
}

const products = [
  { brand: 'Bisleri', size: '250 ml', pack: 'Pack / case quantity on request', tag: 'Events & catering', img: 'https://images.unsplash.com/photo-1560023907-5f339617ea30?auto=format&fit=crop&w=900&q=85', category: 'Small bottles' },
  { brand: 'Bisleri', size: '500 ml', pack: 'Case quantity on request', tag: 'Popular choice', img: 'https://images.unsplash.com/photo-1606168094336-48f1f7e7f5c2?auto=format&fit=crop&w=900&q=85', category: 'Small bottles' },
  { brand: 'Bisleri', size: '1 L', pack: 'Case quantity on request', tag: 'Office & travel', img: 'https://images.unsplash.com/photo-1523362628745-0c100150b4c0?auto=format&fit=crop&w=900&q=85', category: 'Large bottles' },
  { brand: 'Clear', size: '500 ml / 1 L', pack: 'Bulk packs available subject to stock', tag: 'Value supply', img: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=900&q=85', category: 'Mixed sizes' },
  { brand: 'Campa Sure', size: '500 ml / 1 L', pack: 'Ask for current availability', tag: 'Multiple brands', img: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85', category: 'Mixed sizes' },
  { brand: 'Multi-brand', size: 'Custom sizes', pack: 'Mix brands or sizes in your enquiry', tag: 'Custom order', img: 'https://images.unsplash.com/photo-1559839914-17aae19cec71?auto=format&fit=crop&w=900&q=85', category: 'Mixed sizes' },
]

const waLink = (message) => `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`

function WhatsAppButton({ children = 'WhatsApp us', message = 'Hi! I would like to enquire about bulk bottled water supply in Pune.', className = '' }) {
  return <a className={`btn btn-whatsapp ${className}`} href={waLink(message)} target="_blank" rel="noreferrer"><MessageCircle size={18}/>{children}</a>
}

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['Products', '#products'], ['Who we supply', '#customers'], ['Events', '#events'], ['About', '#about']]
  return <header className="header">
    <a className="logo" href="#top" aria-label="Aqua Supply Pune home"><span className="logo-mark"><Droplets size={24}/></span><span><strong>AQUA SUPPLY</strong><small>PUNE · BULK WATER</small></span></a>
    <nav className={open ? 'nav nav-open' : 'nav'}>{links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}<WhatsAppButton className="nav-cta" message="Hello! I need bulk bottled water supply. Please share details." >Get a quote</WhatsAppButton></nav>
    <button className="menu-btn" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
  </header>
}

function Hero() {
  return <section className="hero" id="top">
    <div className="hero-content"><div className="eyebrow"><span className="eyebrow-dot"/> BULK WATER SUPPLY · PUNE</div>
      <h1>Water for your<br/><em>work, people & moments.</em></h1>
      <p className="hero-copy">Reliable bulk bottled water sourcing for offices, events, retailers, weddings and businesses. Choose from leading brands and get a supply quote tailored to your quantity.</p>
      <div className="hero-actions"><WhatsAppButton message="Hi Aqua Supply Pune! Please help me get a quote for bulk bottled water." >Get a bulk quote</WhatsAppButton><a className="btn btn-outline" href="#products">Explore brands <ArrowRight size={17}/></a></div>
      <div className="hero-proof"><div className="proof-item"><PackageCheck/><span><b>Multi-brand options</b><small>Choose what works for you</small></span></div><div className="proof-item"><Truck/><span><b>Bulk delivery enquiries</b><small>Delivery area confirmed per order</small></span></div></div>
    </div>
    <div className="hero-visual"><div className="hero-image"/><div className="hero-floating"><div className="floating-icon"><Droplets/></div><div><b>One enquiry.</b><p>Multiple brands & quantities</p></div><ArrowUpRight className="float-arrow"/></div><div className="hero-vertical">HYDRATION · SUPPLY · SERVICE</div></div>
  </section>
}

function Brands() { return <section className="brand-strip"><span>BRANDS YOU CAN ASK FOR</span><div className="brand-list"><b className="brand-bisleri">Bisleri</b><b className="brand-clear">clear<span>®</span></b><b className="brand-campa">Campa <small>SURE</small></b><b className="brand-more">& more on request</b></div></section> }

function ProductSection() {
  const [filter, setFilter] = useState('All')
  const brands = ['All', 'Bisleri', 'Clear', 'Campa Sure', 'Multi-brand']
  const filtered = products.filter(p => filter === 'All' || p.brand === filter)
  return <section className="section products-section" id="products"><div className="section-heading"><div><div className="eyebrow">OUR SUPPLY CATALOGUE</div><h2>Choose your brand.<br/><em>We'll help with the quantity.</em></h2></div><p>Availability, pack sizes and pricing may vary. Share your requirement and we'll confirm current stock and a quote.</p></div>
    <div className="filters">{brands.map(b => <button key={b} className={filter === b ? 'filter active' : 'filter'} onClick={() => setFilter(b)}>{b}</button>)}</div>
    <div className="product-grid">{filtered.map((p, i) => <article className="product-card" key={`${p.brand}-${p.size}`}><div className="product-image"><img src={p.img} alt={`${p.brand} bottled water`} loading="lazy"/><span className="product-tag">{p.tag}</span></div><div className="product-info"><div className="product-meta"><span>{p.brand}</span><span>{p.category}</span></div><h3>{p.size}</h3><p>{p.pack}</p><a href="#quote" className="product-link" onClick={() => document.getElementById('quote')?.scrollIntoView({behavior:'smooth'})}>Enquire about this <ArrowRight size={16}/></a></div></article>)}</div>
    <p className="catalogue-note">Product photos are illustrative. Exact brand packaging, sizes and stock will be confirmed before order acceptance.</p>
  </section>
}

const customerTypes = [
  { icon: Building2, title: 'Offices & workplaces', desc: 'Regular supply for staff, visitors, meetings and pantry requirements.' },
  { icon: Sparkles, title: 'Events & concerts', desc: 'Plan bottled water requirements for crowd sizes, crew and event teams.' },
  { icon: CalendarDays, title: 'Weddings & functions', desc: 'Bulk supply for wedding venues, celebrations and catering partners.' },
  { icon: Store, title: 'Retailers & businesses', desc: 'Enquire about case quantities and repeat replenishment for resale.' },
]
function Customers() { return <section className="section customers-section" id="customers"><div className="section-heading"><div><div className="eyebrow">WHO WE SUPPLY</div><h2>Built around your<br/><em>business needs.</em></h2></div><p>Whether you need a few cases or a planned recurring requirement, we help you find a practical supply option.</p></div><div className="customer-grid">{customerTypes.map(({icon:Icon,title,desc})=><div className="customer-card" key={title}><div className="customer-icon"><Icon/></div><h3>{title}</h3><p>{desc}</p><a href="#quote">Discuss your requirement <ArrowUpRight size={15}/></a></div>)}</div></section> }

function Events() {
  const [people, setPeople] = useState(250); const [bottles, setBottles] = useState(2); const estimate = people * bottles
  return <section className="event-section" id="events"><div className="event-text"><div className="eyebrow eyebrow-light">EVENTS · WEDDINGS · CORPORATE</div><h2>Make hydration<br/><em>part of the plan.</em></h2><p>Planning a concert, wedding, conference or gathering? Use our quick estimate to plan bottles per guest, then request a supply quote.</p><WhatsAppButton className="btn-light" message="Hi! I'm planning an event and need bottled water. Can you help me with bulk supply and a quote?">Plan my event supply</WhatsAppButton></div><div className="estimator"><div className="estimator-title"><span>QUICK EVENT ESTIMATOR</span><small>Planning guide, not a final order quantity</small></div><label>Expected guests <strong>{people.toLocaleString('en-IN')}</strong></label><input type="range" min="25" max="10000" step="25" value={people} onChange={e=>setPeople(+e.target.value)}/><div className="range-labels"><span>25</span><span>10,000</span></div><label>Bottles per guest <strong>{bottles}</strong></label><div className="bottle-options">{[1,2,3,4].map(n=><button key={n} className={bottles===n?'selected':''} onClick={()=>setBottles(n)}>{n}</button>)}</div><div className="estimate-result"><span>Estimated bottles</span><strong>{estimate.toLocaleString('en-IN')}</strong><small>Adjust for event duration, weather, food service and other beverages.</small></div><WhatsAppButton message={`Hi! I am planning an event for approximately ${people} guests and estimating ${estimate} bottles (${bottles} per guest). Please quote for bulk bottled water supply.`}>Request event quote <ArrowRight size={16}/></WhatsAppButton></div></section>
}

function QuoteSection() {
  const [form, setForm] = useState({name:'',business:'',type:'Office / corporate',quantity:'',size:'500 ml',area:'',date:'',notes:''})
  const change = (key, value) => setForm(f=>({...f,[key]:value}))
  const message = `Bulk water supply enquiry\nName: ${form.name}\nBusiness/organisation: ${form.business || 'Not provided'}\nCustomer type: ${form.type}\nQuantity: ${form.quantity || 'Need guidance'}\nBottle size: ${form.size}\nDelivery area: ${form.area}\nDate: ${form.date || 'Flexible / not specified'}\nDetails: ${form.notes || 'None'}`
  return <section className="section quote-section" id="quote"><div className="quote-intro"><div className="eyebrow">LET'S GET YOUR QUOTE</div><h2>Tell us what<br/><em>you need.</em></h2><p>Share a few details. Our team can confirm brand availability, pricing, delivery options and the next steps.</p><div className="quote-assurance"><Check/><span><b>No checkout required</b><small>Start with a simple enquiry</small></span></div><div className="quote-assurance"><Check/><span><b>Flexible quantities</b><small>Ask about one-time or repeat supply</small></span></div></div>
    <form className="quote-form" onSubmit={e=>{e.preventDefault();window.open(waLink(message),'_blank','noopener,noreferrer')}}><div className="form-title"><h3>Supply enquiry</h3><span>* Required</span></div><div className="form-row"><label>Your name *<input required value={form.name} onChange={e=>change('name',e.target.value)} placeholder="Full name"/></label><label>Business / organisation<input value={form.business} onChange={e=>change('business',e.target.value)} placeholder="Company or event name"/></label></div><div className="form-row"><label>Requirement type<select value={form.type} onChange={e=>change('type',e.target.value)}>{['Office / corporate','Event / concert','Wedding / function','Retail / shop','Restaurant / café','Personal / other'].map(v=><option key={v}>{v}</option>)}</select></label><label>Bottle size<select value={form.size} onChange={e=>change('size',e.target.value)}>{['250 ml','500 ml','1 L','2 L','Mixed sizes / unsure'].map(v=><option key={v}>{v}</option>)}</select></label></div><div className="form-row"><label>Approx. quantity<input value={form.quantity} onChange={e=>change('quantity',e.target.value)} placeholder="e.g. 100 cases or 1,000 bottles"/></label><label>Delivery area in Pune *<input required value={form.area} onChange={e=>change('area',e.target.value)} placeholder="Area / landmark"/></label></div><div className="form-row"><label>Preferred date<input type="date" value={form.date} onChange={e=>change('date',e.target.value)}/></label><label>Additional details<textarea rows="2" value={form.notes} onChange={e=>change('notes',e.target.value)} placeholder="Brands, frequency, unloading/access info…"/></label></div><button className="btn btn-dark submit-btn" type="submit">Send enquiry on WhatsApp <ArrowRight size={18}/></button><p className="form-small">Submitting opens WhatsApp with your enquiry details. You can review and send the message there.</p></form>
  </section>
}

function AboutFaq() {
  const [active, setActive] = useState(0)
  const faqs = [
    ['Do you sell different water brands?', 'Yes. We plan to source and supply multiple brands such as Bisleri, Clear and Campa Sure, subject to availability and your location.'],
    ['Can I order for an event or wedding?', 'Yes. Share your expected attendance, event date, venue area, bottle size and estimated quantity to request a quote.'],
    ['Do you have a minimum order quantity?', 'Minimum order and delivery feasibility depend on quantity, product availability and destination. Contact us with your requirement.'],
    ['Do you deliver across Pune?', 'Service coverage and delivery charges are confirmed individually. Send your locality or pin code before finalising your order.'],
    ['Can businesses arrange recurring supply?', 'Yes, recurring supply enquiries are welcome. Frequency, quantities, pricing and payment terms can be discussed and confirmed in writing.'],
  ]
  return <section className="section about-faq" id="about"><div className="about-panel"><div className="eyebrow eyebrow-light">YOUR LOCAL BULK SUPPLY PARTNER</div><h2>Simple sourcing.<br/><em>Reliable communication.</em></h2><p>Aqua Supply Pune aims to make bulk bottled water sourcing easier by connecting customers with popular packaged drinking water brands and helping coordinate the supply that fits their needs.</p><div className="about-values"><span><Check/> Clear quotes</span><span><Check/> Brand options</span><span><Check/> Planned deliveries</span></div><WhatsAppButton className="btn-light" message="Hello Aqua Supply Pune. I would like to know more about your bulk water supply service.">Talk to our team</WhatsAppButton></div><div className="faq-panel"><div className="eyebrow">GOOD TO KNOW</div><h2>Frequently asked<br/>questions</h2>{faqs.map(([q,a],i)=><div className={`faq-item ${active===i?'faq-active':''}`} key={q}><button onClick={()=>setActive(active===i?-1:i)}><span>{q}</span><ChevronDown size={18}/></button>{active===i&&<p>{a}</p>}</div>)}</div></section>
}
function Footer() { return <footer className="footer"><div className="footer-main"><div className="logo logo-footer"><span className="logo-mark"><Droplets size={24}/></span><span><strong>AQUA SUPPLY</strong><small>PUNE · BULK WATER</small></span></div><p>Bulk bottled water supply for people, businesses and events.</p><WhatsAppButton message="Hi Aqua Supply Pune, I have a bulk water supply enquiry." >Contact via WhatsApp</WhatsAppButton></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {BUSINESS.name}. Replace business details before publishing.</span><span>Serving {BUSINESS.serviceArea}</span></div></footer> }
function App() { return <><Header/><main><Hero/><Brands/><ProductSection/><Customers/><Events/><QuoteSection/><AboutFaq/></main><Footer/><a className="floating-wa" href={waLink('Hi! I need bulk bottled water supply information.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle/></a></> }

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
