import Reveal from '@/components/ui/Reveal'
import SectionKicker from '@/components/ui/SectionKicker'
import { couple } from '@/data/site'
import { ArrowUpRight } from 'lucide-react'

export default function Story() {
  return (
    <section id="stories" className="story section-cream">
      <div className="section-head">
        <div>
          <SectionKicker>02 / STORIES</SectionKicker>
          <h2>Yash <span>×</span> Pavithra</h2>
        </div>
        <p className="muted">A timeless love story<br/>captured in Karnataka.</p>
      </div>
      <div className="story-stage">
        <Reveal className="story-image story-main"><img src={couple[0].src} alt={couple[0].alt}/></Reveal>
        <Reveal className="story-image story-small"><img src={couple[3].src} alt={couple[3].alt}/></Reveal>
        <Reveal className="story-copy"><span>THE FIRST LOOK</span><p>Some stories are written with words. Ours is painted with love.</p></Reveal>
      </div>
      <div className="story-row">{couple.slice(1).map(x=><Reveal key={x.src}><img src={x.src} alt={x.alt}/></Reveal>)}</div>
      <div className="story-film">
        <img src={couple[4].src} alt="Candid wedding moment from the Yash and Pavithra story"/>
        <div><span>VIEW THE FULL STORY</span><ArrowUpRight size={18}/></div>
      </div>
    </section>
  )
}