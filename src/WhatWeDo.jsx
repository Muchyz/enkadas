import { useState } from 'react'
import { Drill, Waves, Cylinder, Sun, Thermometer, Sprout, ArrowRight } from 'lucide-react'

const pool = 'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&w=900&q=75'

const items = [
  [Drill, 'Water supply', 'Pumps and borehole systems matched to the water available and the height it must travel.', '/irrigation.jpg'],
  [Waves, 'Pipework and connections', 'HDPE pressure pipe, drainage pipe and fittings chosen for the duty.', '/wwd/pipes.jpg'],
  [Cylinder, 'Storage and treatment', 'Tanks, water towers, filters and reverse osmosis for the water you use.', '/wwd/tanks.jpg'],
  [Sun, 'Hot water and solar power', 'Solar heaters, heat pumps, panels, inverters and batteries.', '/hotwater.jpg'],
  [Thermometer, 'Fountains, steam and sauna', 'Pools, fountains, steam rooms and saunas, with access left for servicing.', pool],
  [Sprout, 'Irrigation', 'Pop-up sprinklers, overhead sprinklers and drip lines for lawns and farms.', '/wwd/irrigation.jpg'],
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
      <h2>Water and power, planned together</h2>
      <div className="wwd">
        {items.map(([I, t, d, src], n) => (
          <a className="wcard2" href="#/services" key={t}>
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
