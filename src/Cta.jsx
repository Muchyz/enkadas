import { ArrowRight, Phone, MapPin, Camera, FileText } from 'lucide-react'
import Wa from './Wa.jsx'

const steps = [
  [MapPin, 'Send the location'],
  [Camera, 'Add a site photo or sketch'],
  [FileText, 'Describe the application'],
]

export default function Cta() {
  return (
    <section className="cta2">
      <span className="cblob c1" /><span className="cblob c2" />
      <div className="wrap">
        <div className="cbox">
          <p className="ceye">Request a quotation</p>
          <h2>Start Right, Get it Right.</h2>
          <p className="cp">Tell us what you want the system to do. A few site details help us respond to your enquiry.</p>
          <ol className="csteps">
            {steps.map(([I, t], n) => (
              <li key={t}><span className="cn">{n + 1}</span><I size={18} /> {t}</li>
            ))}
          </ol>
          <div className="cbtns">
            <a className="cb main" href="#/contact">Request a quotation <ArrowRight size={18} /></a>
            <a className="cb wa" href="https://wa.me/254797300209"><Wa size={20} /> Chat on WhatsApp</a>
          </div>
          <a className="ccall" href="tel:+254797300209"><Phone size={16} /> Or call 0797 300 209</a>
        </div>
      </div>
    </section>
  )
}
