import { useState } from 'react'
import { Drill, Waves, Cylinder, Sun, Thermometer, Sprout, ArrowRight } from 'lucide-react'

const pool = '/photos/pool.jpg'

const ids = ['water', 'pipes', 'storage', 'solar', 'features', 'irrigation']

const items = [
  [Drill, 'Water supply', 'From source to outlet, match pump flow and pressure to the water available and the height it must travel.', '/photos/borehole.jpg'],
  [Waves, 'Pipework & connections', 'Choose pipes and joints for the duty: a pressurised supply main or a gravity drain.', '/photos/pipes.jpg'],
  [Cylinder, 'Storage & treatment', 'Storage covers gaps in supply. Treatment addresses what the water contains and how it will be used.', '/photos/tanks.jpg'],
  [Sun, 'Hot water & solar power', 'Size hot-water storage for the busiest draw and solar power for the electrical loads that need to run.', '/photos/heater.jpg'],
  [Thermometer, 'Fountains, steam and sauna', 'Water movement, humid heat and dry heat each call for different equipment and finishes.', '/photos/pool.jpg'],
  [Sprout, 'Irrigation', 'Deliver water where the landscape or crop needs it, at a rate the available supply can sustain.', '/photos/sprinkler.jpg'],
]

function Photo({ src, I }) {
  const [bad, setBad] = useState(false)
  return bad
    ? <div className="wph"><I size={64} strokeWidth={1.2} /></div>
    : <img className="wimg" src={src} alt="" loading="lazy" onError={() => setBad(true)} />
}

export default function WhatWeDo() {
  return (
    <section className="wrap">
      <p className="eyebrow">What we do</p>
      <h2>Our capabilities</h2>
      <div className="wwd">
        {items.map(([I, t, d, src], n) => (
          <a className="wcard2" href={`#/services/${ids[n]}`} key={t}>
            <div className="wmedia">
              <Photo src={src} I={I} />
              <span className="wnum2">{String(n + 1).padStart(2, '0')}</span>
            </div>
            <div className="wbody">
              <span className="ic wic"><I size={24} /></span>
              <h3>{t}</h3>
              <p>{d}</p>
              <span className="wmore">Learn more <ArrowRight size={16} /></span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
