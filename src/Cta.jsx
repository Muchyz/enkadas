import { ArrowRight, Phone, MapPin, Camera, Lightbulb } from 'lucide-react'
import Wa from './Wa.jsx'

const steps = [
  [MapPin, 'Send your site location'],
  [Camera, 'Share photos and readings'],
  [Lightbulb, 'Get a clear recommendation'],
]

export default function Cta() {
  return (
    <section className="cta2">
      <span className="cblob c1" /><span className="cblob c2" />
      <div className="wrap">
        <div className="cbox">
          <p className="ceye">Let us talk</p>
          <h2>Ready to start right?</h2>
          <p className="cp">Tell us about your site and what you want to solve. We will help you choose the right system.</p>
          <ol className="csteps">
            {steps.map(([I, t], n) => (
              <li key={t}><span className="cn">{n + 1}</span><I size={18} /> {t}</li>
            ))}
          </ol>
          <div className="cbtns">
            <a className="cb main" href="#/contact">Request a quote <ArrowRight size={18} /></a>
            <a className="cb wa" href="https://wa.me/254797300209"><Wa size={20} /> Chat on WhatsApp</a>
          </div>
          <a className="ccall" href="tel:+254797300209"><Phone size={16} /> Or call 0797 300 209</a>
        </div>
      </div>
    </section>
  )
}
