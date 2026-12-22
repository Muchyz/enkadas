import WhatWeDo from './WhatWeDo.jsx'
import Cta from './Cta.jsx'
import Services from './Services.jsx'
import Hero from './Hero.jsx'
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
  [Drill, 'Water supply and irrigation', 'Boreholes, pumps, pipework, tanks and irrigation, from source to tap.', '/irrigation.jpg'],
  [Sun, 'Hot water and solar power', 'Solar heaters, heat pumps, panels, inverters and batteries.', '/hotwater.jpg'],
  [Waves, 'Fountains, steam and sauna', 'Pools, fountains, steam rooms and saunas, with access left for servicing.', '1575429198097-0414ec08e8cd'],
]

const Ic = ({ I, s = 26 }) => <span className="ic"><I size={s} /></span>

function Img({ src, alt, className }) {
  const [bad, setBad] = useState(false)
  return bad
    ? <div className={`${className} ph`} />
    : <img className={className} src={src.startsWith('/') ? src : U(src)} alt={alt} loading="lazy" onError={() => setBad(true)} />
}

function useRoute() {
  const parse = () => location.hash.replace(/^#\/?/, '').split('/')
  const [route, setRoute] = useState(parse()[0])
  useEffect(() => {
    const go = () => {
      const [page, sec] = parse()
      setRoute(page)
      if (sec) setTimeout(() => document.getElementById(sec)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 200)
      else window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', go)
    go()
    return () => window.removeEventListener('hashchange', go)
  }, [])
  return route
}


function Home() {
  return (
    <>
      <Hero />

      <WhatWeDo />

      <section className="sky">
        <div className="wrap split">
          <Img className="big" src="/approach.jpg" alt="Modern home" />
          <div>
            <p className="eyebrow">What guides the choice</p>
            <h2>Water and power are connected decisions</h2>
            <ul className="ticks">
              {['Measure demand before sizing', 'Explain running costs', 'Leave room for the people who will operate and maintain the equipment'].map(t => <li key={t}><CheckCircle2 size={20} /> {t}</li>)}
            </ul>
            <a className="btn" href="#/services">See our capabilities <ArrowRight size={18} /></a>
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
      <section className="phero"><div className="wrap"><p className="tag">About and Contact</p><h1>Contacts &amp; enquiries</h1></div></section>
      <section className="wrap">
        <p className="lead">Water and power are connected decisions. We look at the source, the point of use and the hours in between.</p>
        <div className="cards">
          <div className="card pad"><Ic I={Target} /><h3>Who we serve</h3><p>Homes and estates, working farms, hotels and institutions need different flows, reserves and operating hours.</p></div>
          <div className="card pad"><Ic I={Eye} /><h3>What we provide</h3><p>Boreholes, pumps and pipework move water. Tanks and treatment keep it ready for use. Solar power and water heating support daily demand.</p></div>
          <div className="card pad"><Ic I={ShieldCheck} /><h3>What guides the choice</h3><p>Measure demand before sizing. Explain running costs. Leave room for the people who will operate and maintain the equipment.</p></div>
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
            <h3 className="mt">Request a quotation</h3>
            <ul className="ticks">
              {['Site location', 'A site photo or sketch', 'A description of the application', 'For an upgrade, the installed equipment details', 'Pumps: flow and lift', 'Heating: when the largest hot-water draw occurs', 'Solar power: loads and hours of use'].map(t => <li key={t}><CheckCircle2 size={20} /> {t}</li>)}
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
