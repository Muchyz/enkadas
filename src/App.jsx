import { Sun, Droplets, Drill, Cylinder, Gauge, Filter, Waves, Flame, Phone, Mail, MapPin, MessageCircle } from 'lucide-react'

const PHONE = '+254797300209'
const EMAIL = 'info@enkadas.co.ke'
const WHATSAPP = 'https://wa.me/254797300209'

const services = [
  [Drill, 'Borehole drilling', 'Well water drilling for your water supply.'],
  [Sun, 'Solar pumping', 'Borehole pumps powered by the sun.'],
  [Waves, 'HDPE pipework', 'Pipework to carry water where it is needed.'],
  [Cylinder, 'Towers and tanks', 'Water towers and storage tanks.'],
  [Filter, 'Water treatment', 'Treatment for your water supply.'],
  [Gauge, 'Pressure boosting', 'Stronger water pressure at your taps.'],
  [Droplets, 'Solar power', 'Solar energy systems.'],
  [Flame, 'Water heating', 'Solar water heaters, heat pumps and boilers.'],
]

export default function App() {
  return (
    <>
      <header className="hero">
        <nav>
          <strong>Enkadas</strong>
          <a href={`tel:${PHONE}`}><Phone size={18} /> Call us</a>
        </nav>
        <div className="wrap">
          <h1>Water from the ground. Power from the sun.</h1>
          <p>Water pumping and renewable energy solutions from Nairobi, Kenya.</p>
          <a className="btn" href={WHATSAPP}><MessageCircle size={20} /> Chat on WhatsApp</a>
        </div>
      </header>

      <main className="wrap">
        <h2>What we do</h2>
        <ul className="services">
          {services.map(([Icon, title, text]) => (
            <li key={title}>
              <Icon size={30} />
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ul>
        <img src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1200&q=75" alt="Solar panels" loading="lazy" />
      </main>

      <footer>
        <div className="wrap">
          <h2>Every drop matters</h2>
          <p><a href={`tel:${PHONE}`}><Phone size={18} /> +254 797 300209</a></p>
          <p><a href={`mailto:${EMAIL}`}><Mail size={18} /> {EMAIL}</a></p>
          <p><MapPin size={18} /> Nairobi, Kenya. Open 24 hours.</p>
          <small>© {new Date().getFullYear()} Enkadas Enterprises Ltd</small>
        </div>
      </footer>
    </>
  )
}
