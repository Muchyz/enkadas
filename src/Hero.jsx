import { Drill, Sun, MapPin, ArrowRight, Droplets, Zap } from 'lucide-react'
import Wa from './Wa.jsx'

const WA = 'https://wa.me/254797300209'

export default function Hero() {
  return (
    <section className="h2">
      <span className="blob b1" /><span className="blob b2" />
      <div className="h2in">
        <div className="h2txt">
          <span className="pill"><span className="dot" /> Boreholes, solar and water systems</span>
          <h1>Water from the ground. <em>Power from the sun.</em></h1>
          <p className="h2sub">Systems that are easy to run and easy to maintain, planned around how you use water and power.</p>
          <div className="h2btns">
            <a className="btn" href={WA}><Wa size={20} /> Chat on WhatsApp</a>
            <a className="btn ghost" href="#/services">Our services <ArrowRight size={18} /></a>
          </div>
          <div className="facts">
            <div><Drill size={20} /><b>Borehole to tap</b></div>
            <div><Sun size={20} /><b>Solar powered</b></div>
            <div><MapPin size={20} /><b>Based in Nairobi</b></div>
          </div>
        </div>
        <div className="h2img">
          <img src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1000&q=75" alt="Solar panels" />
          <div className="glass g1"><span className="gi"><Droplets size={20} /></span><div><b>Clean water</b><small>Pumps, tanks, treatment</small></div></div>
          <div className="glass g2"><span className="gi"><Zap size={20} /></span><div><b>Solar power</b><small>Panels and backup</small></div></div>
        </div>
      </div>
    </section>
  )
}
