import Wa from './Wa.jsx'
import Footer from './Footer.jsx'
import { useState, useEffect } from 'react'
import { Sun, Droplets, Drill, Cylinder, Gauge, Filter, Waves, Flame, Sprout, Phone, Mail, MapPin, MessageCircle, Menu, X, ArrowRight, Facebook, Instagram, Ruler, ClipboardCheck, Wrench, CheckCircle2, Target, Eye, ShieldCheck } from 'lucide-react'

const TEL = '+254797300209', PHONE = '0797 300 209', EMAIL = 'info@enkadas.co.ke'
const WA = 'https://wa.me/254797300209'
const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=75`

const services = [
  [Drill, 'Borehole systems', 'Surveys, drilling, test pumping, equipping and revival of existing boreholes.'],
  [Gauge, 'Pumps and pressure boosting', 'Booster, transfer, irrigation and drainage pumps sized to your demand.'],
  [Waves, 'HDPE pipework', 'Pressure pipes, drainage pipes and fittings for new lines or repairs.'],
  [Cylinder, 'Tanks and water towers', 'Polyethylene, GRP and steel storage, ground level or elevated.'],
  [Filter, 'Water treatment', 'Under-sink RO, inline filters, central and commercial RO systems.'],
  [Flame, 'Solar water heating', 'Solar heaters and heat pumps for homes, hotels and institutions.'],
  [Sun, 'Solar power and backup', 'Solar panels, inverters, lithium batteries and solar pumping.'],
  [Droplets, 'Pools, saunas, steam rooms', 'Pools, fountains, water features, steam rooms and saunas.'],
  [Sprout, 'Irrigation', 'Pop-up sprinklers, overhead sprinklers and drip systems.'],
]
const steps = [
  [Ruler, 'Understand the demand', 'Tell us what must work and when, such as borehole yield or the morning hot water peak.'],
  [Gauge, 'Size the system', 'We compare equipment against the measured need before recommending anything.'],
  [ClipboardCheck, 'Agree the installation', 'Pipe routes, power, controls and access are confirmed before work starts.'],
  [Wrench, 'Check it in use', 'Handover tests, recorded settings and a walk-through for the operator.'],
]
const pillars = [
  [Drill, 'Water supply and irrigation', 'Boreholes, pumps, pipework, tanks and irrigation, from source to tap.', '1500382017468-9049fed747ef'],
  [Sun, 'Hot water and solar power', 'Solar heaters, heat pumps, panels, inverters and batteries.', '1497435334941-8c899ee9e8e9'],
  [Waves, 'Leisure and wellness', 'Pools, fountains, steam rooms and saunas planned around the space.', '1575429198097-0414ec08e8cd'],
]

const Ic = ({ I, s = 26 }) => <span className="ic"><I size={s} /></span>

function Img({ src, alt, className }) {
  const [bad, setBad] = useState(false)
  return bad
    ? <div className={`${className} ph`} />
    : <img className={className} src={U(src)} alt={alt} loading="lazy" onError={() => setBad(true)} />
}

function useRoute() {
  const get = () => location.hash.replace('#/', '').replace('#', '')
  const [route, setRoute] = useState(get())
  useEffect(() => {
    const on = () => { setRoute(get()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

const Cta = () => (
  <section className="cta">
    <div className="wrap">
      <h2>Ready to start right?</h2>
      <p>Send your site location, photos and the problem you want to solve.</p>
      <a className="btn light" href="#/contact">Get in touch <ArrowRight size={18} /></a>
      <a className="btn ghost" href={WA}><Wa size={18} /> WhatsApp</a>
    </div>
  </section>
)

function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap up">
          <p className="tag"><MapPin size={16} /> Nairobi, Kenya</p>
          <h1>Water from the ground. Power from the sun.</h1>
          <p className="sub">Borehole, solar and water systems that are easy to run and easy to maintain.</p>
          <a className="btn" href={WA}><Wa size={20} /> Chat on WhatsApp</a>
          <a className="btn ghost" href="#/services">Our services <ArrowRight size={18} /></a>
          <div className="chips">
            <span className="chip"><Drill size={16} /> Boreholes</span>
            <span className="chip"><Sun size={16} /> Solar</span>
            <span className="chip"><Filter size={16} /> Treatment</span>
            <span className="chip"><Sprout size={16} /> Irrigation</span>
          </div>
        </div>
        <svg className="wave" viewBox="0 0 1440 80" preserveAspectRatio="none"><path d="M0 40C240 90 480 0 720 40S1200 10 1440 40V80H0Z" fill="#fff" /></svg>
      </section>

      <section className="wrap">
        <p className="eyebrow">What we do</p>
        <h2>Water, energy and leisure under one roof</h2>
        <div className="cards">
          {pillars.map(([I, t, d, img]) => (
            <div className="card" key={t}>
              <Img className="cimg" src={img} alt={t} />
              <div className="body"><Ic I={I} /><h3>{t}</h3><p>{d}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="sky">
        <div className="wrap split">
          <Img className="big" src="1600585154340-be6161a56a0c" alt="Modern home" />
          <div>
            <p className="eyebrow">Our approach</p>
            <h2>Designed around how you use water and power</h2>
            <ul className="ticks">
              {['Measure before sizing', 'Clear choices and running costs', 'Equipment left accessible for upkeep'].map(t => <li key={t}><CheckCircle2 size={20} /> {t}</li>)}
            </ul>
            <a className="btn" href="#/services">See how we work <ArrowRight size={18} /></a>
          </div>
        </div>
      </section>
      <Cta />
    </>
  )
}

function Services() {
  return (
    <>
      <section className="phero"><div className="wrap"><p className="tag">Services</p><h1>Everything from borehole to tap</h1></div></section>
      <section className="wrap">
        <div className="cards three">
          {services.map(([I, t, d]) => (
            <div className="card pad" key={t}><Ic I={I} /><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </section>
      <section className="sky">
        <div className="wrap">
          <p className="eyebrow">Process</p>
          <h2>How we work</h2>
          <div className="cards four">
            {steps.map(([I, t, d], i) => (
              <div className="card pad" key={t}><span className="num">{i + 1}</span><Ic I={I} /><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  )
}

function Contact() {
  const [f, setF] = useState({ name: '', place: '', need: '' })
  const set = k => e => setF({ ...f, [k]: e.target.value })
  const send = () => window.open(`${WA}?text=${encodeURIComponent(`Hello Enkadas, I am ${f.name}. Location: ${f.place}. I need: ${f.need}`)}`, '_blank')
  return (
    <>
      <section className="phero"><div className="wrap"><p className="tag">About and Contact</p><h1>Let us plan it with you</h1></div></section>
      <section className="wrap">
        <p className="lead">Enkadas Enterprises Ltd brings water, energy and leisure systems together for homes, farms, hotels and institutions. We plan installations around how a property uses water and power, including what its operators will need to maintain.</p>
        <div className="cards">
          <div className="card pad"><Ic I={Target} /><h3>Mission</h3><p>Make water and energy systems easier to specify, operate and maintain.</p></div>
          <div className="card pad"><Ic I={Eye} /><h3>Vision</h3><p>Homes, farms and shared facilities that meet daily needs without wasting water or power.</p></div>
          <div className="card pad"><Ic I={ShieldCheck} /><h3>Values</h3><p>Measure before sizing. Explain the choices and running costs. Leave equipment accessible.</p></div>
        </div>
      </section>
      <section className="sky">
        <div className="wrap split top">
          <div>
            <h2>Contact us</h2>
            <a className="row" href={`tel:${TEL}`}><Ic I={Phone} s={22} /> {PHONE}</a>
            <a className="row" href={`mailto:${EMAIL}`}><Ic I={Mail} s={22} /> {EMAIL}</a>
            <div className="row"><Ic I={MapPin} s={22} /> P.O. Box 18920-00500, Nairobi</div>
            <a className="row" href="https://instagram.com/enkadas"><Ic I={Instagram} s={22} /> @enkadas</a>
            <div className="row"><Ic I={Facebook} s={22} /> Enkadas Enterprises Ltd</div>
            <h3 className="mt">What to send with an enquiry</h3>
            <ul className="ticks">
              {['Site location', 'A sketch or photos', 'The problem you want to solve', 'Any water or electricity readings'].map(t => <li key={t}><CheckCircle2 size={20} /> {t}</li>)}
            </ul>
          </div>
          <div className="formbox">
            <h2>Send an enquiry</h2>
            <input placeholder="Your name" value={f.name} onChange={set('name')} />
            <input placeholder="Site location" value={f.place} onChange={set('place')} />
            <textarea rows="4" placeholder="What do you need?" value={f.need} onChange={set('need')} />
            <button className="btn" onClick={send}><Wa size={20} /> Send on WhatsApp</button>
          </div>
        </div>
      </section>
    </>
  )
}

export default function App() {
  const route = useRoute()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [route])
  const Page = route === 'services' ? Services : route === 'contact' ? Contact : Home
  const link = (to, label) => <a href={`#/${to}`} className={route === to ? 'on' : ''}>{label}</a>
  return (
    <>
      <header className="top">
        <div className="bar">
          <a className="brand" href="#/"><img className="blogo" src="/logo.png" alt="Enkadas Enterprises" /></a>
          <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
          <nav className={open ? 'open' : ''}>{link('', 'Home')}{link('services', 'Services')}{link('contact', 'About and Contact')}</nav>
        </div>
      </header>
      <Page />
      <Footer />
    </>
  )
}
