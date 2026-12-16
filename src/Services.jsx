import { Drill, Gauge, Waves, Cylinder, Filter, Flame, Sun, Droplets, Sprout, Zap, Thermometer, Ruler, ClipboardCheck, Wrench, ArrowRight } from 'lucide-react'
import Wa from './Wa.jsx'

const WA = 'https://wa.me/254797300209'

const groups = [
  { id: 'water', n: '01', eyebrow: 'Water', title: 'Water supply and irrigation', img: '/irrigation.jpg', big: Drill,
    intro: 'From the borehole to the point of use, with every part sized to your demand.',
    items: [
      [Drill, 'Borehole systems', 'Hydrogeological surveys, drilling and test pumping, plus equipping or reviving existing boreholes.'],
      [Gauge, 'Pumps and pressure boosting', 'Booster, transfer, irrigation and drainage pumps chosen for flow and operating pressure.'],
      [Waves, 'HDPE pipework', 'Pressure pipes, drainage pipes and fittings for new lines, extensions and repairs.'],
      [Sprout, 'Irrigation', 'Pop-up sprinklers, overhead sprinklers and drip lines for lawns, landscapes and farms.'],
    ] },
  { id: 'storage', n: '02', eyebrow: 'Storage', title: 'Storage and treatment', big: Cylinder,
    intro: 'Keep a reserve for peak demand and improve the water you use.',
    items: [
      [Cylinder, 'Tanks and water towers', 'Polyethylene, GRP and steel storage, at ground level or raised for gravity supply.'],
      [Filter, 'Water treatment', 'Under-sink RO, inline filters, and central or commercial RO systems guided by a water analysis.'],
    ] },
  { id: 'solar', n: '03', eyebrow: 'Energy', title: 'Hot water and solar power', img: '/hotwater.jpg', big: Sun,
    intro: 'Match generation and storage to the times your property needs energy.',
    items: [
      [Flame, 'Solar water heating', 'Flat-plate solar heaters and heat pumps for homes, hotels and institutions.'],
      [Sun, 'Solar power', 'Solar panels and inverters for household, business and farm loads.'],
      [Zap, 'Backup and solar pumping', 'Lithium batteries for outages, and solar pumping that fills tanks in daylight.'],
    ] },
  { id: 'leisure', n: '04', eyebrow: 'Leisure', title: 'Leisure and wellness', big: Waves,
    intro: 'Planned around the space they serve, with access left for upkeep.',
    items: [
      [Waves, 'Pools and water features', 'Circulation, filtration, disinfection and heating for pools, fountains and cascades.'],
      [Thermometer, 'Steam rooms and saunas', 'Construction and equipping for homes, hotels, spas and health clubs.'],
    ] },
]

const steps = [
  [Ruler, 'Understand the demand', 'Tell us what must work and when, such as borehole yield or the morning hot water peak.'],
  [Gauge, 'Size the system', 'We compare equipment against the measured need before recommending anything.'],
  [ClipboardCheck, 'Agree the installation', 'Pipe routes, power, controls and access are confirmed before work starts.'],
  [Wrench, 'Check it in use', 'Handover tests, recorded settings and a walk-through for the operator.'],
]

const jump = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

export default function Services() {
  return (
    <>
      <section className="sh">
        <div className="wrap">
          <p className="crumbs">Home / Services</p>
          <h1>Everything from borehole to tap</h1>
          <p className="shsub">Water, solar and leisure systems, planned around how your property uses them.</p>
        </div>
      </section>

      <div className="jump">
        {groups.map(g => <button key={g.id} onClick={() => jump(g.id)}>{g.title}</button>)}
      </div>

      {groups.map((g, i) => (
        <section key={g.id} id={g.id} className={`grp ${i % 2 ? 'alt' : ''}`}>
          <div className="wrap gsplit">
            <div className="gmedia">
              {g.img ? <img src={g.img} alt={g.title} loading="lazy" /> : <div className="panel"><g.big size={110} strokeWidth={1.2} /></div>}
              <span className="gnum">{g.n}</span>
            </div>
            <div>
              <p className="eyebrow">{g.eyebrow}</p>
              <h2>{g.title}</h2>
              <p className="gintro">{g.intro}</p>
              <ul className="gitems">
                {g.items.map(([I, t, d]) => (
                  <li key={t}><span className="ic sm"><I size={22} /></span><div><h3>{t}</h3><p>{d}</p></div></li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      <section className="wrap">
        <p className="eyebrow">Process</p>
        <h2>How we work</h2>
        <ol className="tl">
          {steps.map(([I, t, d], i) => (
            <li key={t}><span className="tln">{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>
          ))}
        </ol>
      </section>

      <section className="cta">
        <div className="wrap">
          <h2>Tell us what you need</h2>
          <p>Send the site location, photos and the problem you want to solve.</p>
          <a className="btn light" href="#/contact">Request a quote <ArrowRight size={18} /></a>
          <a className="btn ghost" href={WA}><Wa size={18} /> WhatsApp</a>
        </div>
      </section>
    </>
  )
}
