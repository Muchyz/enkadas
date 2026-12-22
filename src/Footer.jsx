import Wa from './Wa.jsx'
import { Droplets, MapPin, Phone, Mail, MessageCircle, ChevronRight, ArrowUp, Instagram } from 'lucide-react'

const WA = 'https://wa.me/254797300209'
const L = ({ to, children }) => <a href={to}><ChevronRight size={16} /> {children}</a>

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="fbrand">
          <span className="flogo"><img src="/logo.png" alt="Enkadas Enterprises" /></span>
          <p className="feyebrow">Green Energy. Smart Solutions. Every Drop Matters.</p>
          <p className="fdesc">Innovation through technology - renewable energy and water solutions.</p>
          <div className="finfo">
            <p><MapPin size={18} /> P.O. Box 18920-00500, Nairobi</p>
            <p><Phone size={18} /> 0797 300 209</p>
            <p><Mail size={18} /> info@enkadas.co.ke</p>
          </div>
        </div>

        <div className="fcols">
          <div>
            <h4>Company</h4>
            <L to="#/">Home</L>
            <L to="#/services">Services</L>
            <L to="#/contact">About and Contact</L>
          </div>
          <div>
            <h4>Services</h4>
            <L to="#/services/water">Water supply</L>
            <L to="#/services/pipes">Pipework & connections</L>
            <L to="#/services/storage">Storage & treatment</L>
            <L to="#/services/solar">Hot water & solar power</L>
            <L to="#/services/features">Fountains, steam and sauna</L>
            <L to="#/services/irrigation">Irrigation</L>
          </div>
          <div>
            <h4>Support</h4>
            <L to="#/contact">Request a quote</L>
            <L to="#/contact">Send an enquiry</L>
            <L to="#/services">How we work</L>
          </div>
        </div>

        <div className="fbtns">
          <a className="fb wa" href={WA} aria-label="WhatsApp"><Wa size={22} /></a>
          <a className="fb ph" href="tel:+254797300209" aria-label="Call"><Phone size={26} /></a>
          <a className="fb ml" href="mailto:info@enkadas.co.ke" aria-label="Email"><Mail size={26} /></a>
          <a className="fb ig" href="https://instagram.com/enkadas" aria-label="Instagram"><Instagram size={26} /></a>
        </div>

        <p className="fcopy">© {new Date().getFullYear()} Enkadas Enterprises Ltd. Business No. BN-9PC8KYG. All rights reserved.</p>
      </div>

      <a className="floatwa" href={WA} aria-label="Chat on WhatsApp"><Wa size={26} /></a>
    </footer>
  )
}
