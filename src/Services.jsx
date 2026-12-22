import { useState } from 'react'
import { Drill, Gauge, Waves, Cylinder, Filter, Flame, Sun, Droplets, Sprout, Thermometer, Wrench, Ruler, Banknote, Users, Home, Tractor, Hotel, ArrowRight } from 'lucide-react'
import Cta from './Cta.jsx'

const itemPhoto = {
  'Water pumps': '/photos/pumps.jpg',
  'Borehole systems': '/photos/borehole.jpg',
  'Pressure & drainage pipes': '/photos/pipes.jpg',
  'Fittings & accessories': '/photos/fittings.jpg',
  'Water storage & towers': '/photos/tanks.jpg',
  'Water treatment': '/photos/ro.jpg',
  'Solar water heating & heat pumps': '/photos/heater.jpg',
  'Solar power & backup': '/photos/inverter.jpg',
  'Swimming pools & fountains': '/photos/pool.jpg',
  'Steam rooms & saunas': '/photos/sauna.jpg',
}

function Pic({ src, Icon, alt, className }) {
  const [bad, setBad] = useState(false)
  if (bad) return <div className={`${className} pfall`}><Icon size={64} strokeWidth={1.2} /></div>
  return <img className={className} src={src} alt={alt} loading="lazy" onError={() => setBad(true)} />
}

const groups = [
  { id: 'water', n: '01', title: 'Water supply', big: Drill,
    intro: 'From source to outlet, match pump flow and pressure to the water available and the height it must travel.',
    items: [
      [Gauge, 'Water pumps', 'Transfer pumps fill storage tanks. Booster sets maintain pressure when several outlets run together. For drainage or wastewater, choose a pump suited to the liquid.'],
      [Drill, 'Borehole systems', 'Use a pumping test to establish the source yield. Match the pump, delivery pipe and controls to the lift, demand and available grid or solar power.'],
    ],
    sel: ['Selection basis', 'Confirm tested yield, pumping water level, delivery elevation, daily demand and pressure at the outlet.'] },
  { id: 'pipes', n: '02', title: 'Pipework & connections', big: Waves,
    intro: 'Choose pipes and joints for the duty: a pressurised supply main or a gravity drain.',
    items: [
      [Waves, 'Pressure & drainage pipes', 'HDPE pressure pipe distributes clean water. Double-wall corrugated (DWC) and spiral-wound pipes carry stormwater or wastewater under gravity.'],
      [Wrench, 'Fittings & accessories', 'Compression and butt-fusion fittings join compatible HDPE pipe. Bends, tees, reducers, flanges and DWC couplers connect equipment, branches and changes in size.'],
    ],
    sel: ['Selection basis', 'Check pipe material and diameter, flow, pressure or gradient, burial conditions and joint compatibility.'] },
  { id: 'storage', n: '03', title: 'Storage & treatment', big: Cylinder,
    intro: 'Storage covers gaps in supply. Treatment addresses what the water contains and how it will be used.',
    items: [
      [Cylinder, 'Water storage & towers', 'Polyethylene, GRP and steel tanks provide a reserve. Elevation can supply gravity pressure; ground-level storage can feed a pump. Allow access for cleaning and isolation.'],
      [Filter, 'Water treatment', 'Point-of-use filters and under-sink reverse osmosis treat drinking water at the tap. Inline filtration or commercial RO can serve larger properties and process users.'],
    ],
    sel: ['Selection basis', 'Confirm usable reserve, refill rate and required pressure. Use a water analysis to choose treatment stages.'] },
  { id: 'solar', n: '04', title: 'Hot water & solar power', img: '/hotwater.jpg', big: Sun,
    intro: 'Size hot-water storage for the busiest draw and solar power for the electrical loads that need to run.',
    items: [
      [Flame, 'Solar water heating & heat pumps', 'Flat-plate collectors heat an insulated tank. An all-in-one heat pump heats and stores water in one cabinet. Check peak demand, recovery time and airflow.'],
      [Sun, 'Solar power & backup', 'PV panels and an inverter serve daytime loads. Batteries can supply selected appliances after sunset or during an outage. Solar pumps can fill tanks for later use.'],
    ],
    sel: ['Hot-water return line', 'An SR609 controller runs the circulation pump that returns water from the far end of the hot-water line to the tank. Insulate the return pipe to limit heat loss.'] },
  { id: 'features', n: '05', title: 'Fountains, steam and sauna', big: Thermometer,
    intro: 'Water movement, humid heat and dry heat each call for different equipment and finishes.',
    items: [
      [Waves, 'Swimming pools & fountains', 'Pool circulation, filtration and disinfection depend on volume and use. In fountains, pump flow, pressure and nozzles shape the jets, cascades or water walls.'],
      [Thermometer, 'Steam rooms & saunas', 'Steam rooms use a generator, waterproof finishes and drainage. Saunas use a heater, insulated timber lining, benches and ventilation. Both need access for servicing.'],
    ],
    sel: ['Selection basis', 'For water features, confirm the effect and pipe run. For heated rooms, confirm dimensions, finishes and hours of use.'] },
  { id: 'irrigation', n: '06', title: 'Irrigation', img: '/irrigation.jpg', big: Sprout,
    intro: 'Deliver water where the landscape or crop needs it, at a rate the available supply can sustain.',
    items: [
      [Droplets, 'Pop-up sprinklers', 'Retractable spray heads and rotors water lawns. Set the arc and spacing to avoid spraying paths.'],
      [Sprout, 'Overhead sprinklers', 'Impact or rotary heads suit open plots. Match nozzle and spacing to pressure and wind exposure.'],
      [Waves, 'Drip irrigation', 'Filtered drip lines and emitters deliver water near the roots. Allow for flushing and operate drip separately from spray zones.'],
    ],
    sel: ['Selection basis', 'Confirm irrigated area, planting, supply flow and pressure, and hours available for watering.'] },
]

const guide = [
  [Ruler, 'Measure demand before sizing', 'We look at the source, the point of use and the hours in between.'],
  [Banknote, 'Explain running costs', 'You see what each option costs to run, not just to buy.'],
  [Users, 'Leave room for operators', 'Equipment stays accessible for the people who will operate and maintain it.'],
]

const jump = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

export default function Services() {
  return (
    <>
      <section className="sh">
        <div className="wrap">
          <p className="crumbs">Home / Services</p>
          <h1>Our capabilities</h1>
          <p className="shsub">Water and power are connected decisions. We look at the source, the point of use and the hours in between.</p>
        </div>
      </section>
      <div className="serve">
        <span><Home size={18} /> Homes and estates</span>
        <span><Tractor size={18} /> Working farms</span>
        <span><Hotel size={18} /> Hotels and institutions</span>
      </div>
      <div className="jump">
        {groups.map(g => <button key={g.id} onClick={() => jump(g.id)}>{g.title}</button>)}
      </div>
      {groups.map((g, i) => (
        <section key={g.id} id={g.id} className={`grp ${i % 2 ? 'alt' : ''}`}>
          <div className="wrap">
            <span className="gnum2">{g.n}</span>
            <h2>{g.title}</h2>
            <p className="gintro">{g.intro}</p>
            {g.id === 'irrigation' ? (
              <div className="irr">
                <Pic className="irrimg" src="/photos/sprinkler.jpg" Icon={g.big} alt={g.title} />
                <ul className="gitems">
                  {g.items.map(([I, t, d]) => (
                    <li key={t}><span className="ic sm"><I size={22} /></span><div><h3>{t}</h3><p>{d}</p></div></li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="pcards">
                {g.items.map(([I, t, d]) => (
                  <article className="pcard" key={t}>
                    <Pic className="pimg" src={itemPhoto[t]} Icon={I} alt={t} />
                    <div className="pbody"><h3>{t}</h3><p>{d}</p></div>
                  </article>
                ))}
              </div>
            )}
            <div className="sel"><b>{g.sel[0]}</b>{g.sel[1]}</div>
          </div>
        </section>
      ))}
      <section className="wrap">
        <p className="eyebrow">Contacts &amp; enquiries</p>
        <h2>Tell us what you want the system to do</h2>
        <div className="cards">
          <div className="card pad"><h3>Request a quotation</h3><p>Send the location, a site photo or sketch and a description of the application. For an upgrade, include the details of the installed equipment.</p></div>
          <div className="card pad"><h3>Useful measurements</h3><p>For pumps, include flow and lift. For heating, tell us when the largest hot-water draw occurs. For solar power, list the loads and hours of use.</p></div>
        </div>
      </section>
      <Cta />
    </>
  )
}
