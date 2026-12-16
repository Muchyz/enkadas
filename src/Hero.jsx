import { useState, useEffect } from 'react'
import { ArrowRight, Phone, Drill, Sun, Filter, Sprout } from 'lucide-react'

const slides = ['/irrigation.jpg', '/approach.jpg', '/hotwater.jpg']
const badges = ['Boreholes', 'Solar power', 'Water treatment']
const cells = [[Drill, 'Boreholes'], [Sun, 'Solar'], [Filter, 'Treatment'], [Sprout, 'Irrigation']]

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
          <div className="hxeye">Nairobi, Kenya</div>
          <h1>Water from the ground. <em>Power from the sun.</em></h1>
          <p className="hxp">Borehole, solar and water systems that are easy to run and easy to maintain.</p>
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
