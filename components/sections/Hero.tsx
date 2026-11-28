import { ArrowDown } from 'lucide-react'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-image">
        <img src="/media/couple-4.jpg" alt="Uttara Karnataka Photography wedding couple" />
      </div>
      <div className="hero-wash" />
      <div className="hero-copy">
        <p className="eyebrow">UTTARA KARNATAKA · PHOTOGRAPHY & FILMS</p>
        <h1>Stories,<br /><em>worth remembering.</em></h1>
        <p className="hero-sub">Weddings · Pre-Weddings · Portraits</p>
      </div>
      <a className="scroll" href="#intro">
        <span>SCROLL TO ENTER</span>
        <ArrowDown size={16} />
      </a>
    </section>
  )
}