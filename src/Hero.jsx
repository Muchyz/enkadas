import { useState, useEffect } from 'react'
import { ArrowRight, Phone, Drill, Sun, Filter, Sprout, Waves, Thermometer, Cylinder } from 'lucide-react'

const slides = ['/photos/borehole.jpg', '/photos/heater.jpg', '/photos/pool.jpg']
const badges = ['Boreholes', 'Solar power', 'Water treatment']
const cells = [[Drill, 'Water supply'], [Waves, 'Pipework & connections'], [Cylinder, 'Storage & treatment'], [Sun, 'Hot water & solar power'], [Thermometer, 'Fountains, steam and sauna'], [Sprout, 'Irrigation']]

export default function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI(p => (p + 1) % slides.length), 5000)
    return () => clearInterval(t)
  }, [])
  return (
    <section className="hx">
      <div className="hxbg">
        {slides.map((s, n) => <img key={s} src={s} alt="" className={n === i ? 'on' : ''} />)}
        <div className="hxshade" />
      </div>
      <div className="hxin">
        <div className="hxtop">{badges.map(b => <span key={b} className="hxbadge">✓ {b}</span>)}</div>
        <div className="hxmid">
          <div className="hxeye">Renewable energy and water solutions</div>
          <h1>Start Right, <em>Get it Right.</em></h1>
          <p className="hxp">Water and power are connected decisions. We look at the source, the point of use and the hours in between.</p>
          <div className="hxbtns">
            <a className="hxb main" href="#/contact">Get a quote <ArrowRight size={16} /></a>
            <a className="hxb" href="tel:+254797300209"><Phone size={16} /> Call now</a>
          </div>
          <div className="hxstats">
            {cells.map(([I, l]) => <div key={l}><I size={18} /><b>{l}</b></div>)}
          </div>
        </div>
        <div className="hxdots">
          {slides.map((s, n) => <button key={s} className={n === i ? 'on' : ''} onClick={() => setI(n)} aria-label={`Photo ${n + 1}`} />)}
        </div>
      </div>
    </section>
  )
}
