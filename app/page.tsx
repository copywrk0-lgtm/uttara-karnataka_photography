import Link from 'next/link'
import {ArrowDownRight,ArrowUpRight,Instagram,MessageCircle,Phone} from 'lucide-react'
import {couple,editorial} from '@/data/site'
import {INSTAGRAM,CONTACT_PHONE} from '@/lib/constants'

const wa=`https://wa.me/${CONTACT_PHONE}?text=${encodeURIComponent("Hi Uttara Karnataka Photography! I'd like to enquire about a shoot.")}`

export default function Home(){
 return <main className="new-site">
  <header className="new-nav">
   <Link href="/" className="new-logo">UKP<span>®</span></Link>
   <nav><a href="#stories">Stories</a><a href="#approach">Approach</a><a href="#portraits">Portraits</a><a href="#contact">Enquire</a></nav>
   <details className="mobile-menu">
    <summary aria-label="Open navigation">MENU</summary>
    <div className="mobile-menu-panel">
      <a href="#stories">Stories <ArrowUpRight size={14}/></a>
      <a href="#approach">Approach <ArrowUpRight size={14}/></a>
      <a href="#portraits">Portraits <ArrowUpRight size={14}/></a>
      <a href="#contact">Enquire <ArrowUpRight size={14}/></a>
      <a href={wa} target="_blank" rel="noreferrer">WhatsApp <MessageCircle size={14}/></a>
    </div>
   </details>
   <a className="nav-book" href={wa} target="_blank" rel="noreferrer">BOOK A DATE <ArrowUpRight size={14}/></a>
  </header>

  <section className="new-hero">
   <div className="hero-meta"><span>01 — 04</span><span>UTTARA KARNATAKA<br/>INDIA · WORLDWIDE</span></div>
   <div className="hero-title"><p>WEDDING<br/>PHOTOGRAPHY</p><h1>stories<br/><i>with soul.</i></h1></div>
   <div className="hero-media"><img src="/media/couple-4.jpg" alt="Couple photographed outdoors by Uttara Karnataka Photography" /><div className="hero-media-label">YASH × PAVITHRA / KARNATAKA</div></div>
   <a href="#stories" className="hero-scroll">SCROLL <ArrowDownRight size={18}/></a>
  </section>

  <div className="ticker"><div>WEDDINGS · PRE-WEDDINGS · PORTRAITS · KARNATAKA · INDIA · WORLDWIDE ·</div><div>WEDDINGS · PRE-WEDDINGS · PORTRAITS · KARNATAKA · INDIA · WORLDWIDE ·</div></div>

  <section id="stories" className="feature-story">
   <div className="section-index">02 / FEATURED STORY</div>
   <div className="feature-intro"><h2>Yash <i>×</i><br/>Pavithra</h2><p>A wedding story built from the moments nobody plans. The glances, the noise, the quiet, the people.</p><Link href="/stories/yash-pavithra">VIEW FULL STORY <ArrowUpRight size={16}/></Link></div>
   <div className="feature-images"><img className="fi-main" src={couple[0].src} alt="Yash and Pavithra wedding portrait"/><img className="fi-small" src={couple[3].src} alt="Yash and Pavithra candid wedding moment"/></div>
   <div className="feature-caption">YASH × PAVITHRA / KARNATAKA / WEDDING</div>
  </section>

  <section id="approach" className="manifest-new">
   <div className="section-index">03 / OUR APPROACH</div>
   <div className="manifest-copy"><p>Less posing.<br/><i>More living.</i></p><div><p>We photograph people as they actually are — not a collection of perfect poses. The result is a gallery that feels like your day, not somebody else's.</p><a href="#contact">WHY THIS MATTERS <ArrowUpRight size={15}/></a></div></div>
  </section>

  <section id="portraits" className="portrait-new">
   <div className="section-index">04 / PORTRAITS</div>
   <div className="portrait-head"><h2>PEOPLE<br/><i>in frame.</i></h2><div className="portrait-note"><p>Seven frames. One story. A quiet portrait series built around light, texture, movement and the people inside the moment.</p><span>PORTRAIT SERIES / 01—07</span></div></div>
   <div className="masonry portrait-gallery">{editorial.slice(0,7).map((x,i)=><figure key={x.src} className={`masonry-${i+1}`}><div className="portrait-image-wrap"><img src={x.src} alt={x.alt}/><span className="portrait-number">0{i+1}</span></div><figcaption>{['THE ARRIVAL','A QUIET FRAME','BETWEEN MOMENTS','COLOUR / LIGHT','THE DETAIL','AFTER THE CEREMONY','STAY A LITTLE LONGER'][i]}</figcaption></figure>)}</div>
  </section>

  <section className="film-new photo-motion">
   <div className="film-copy"><div className="section-index">05 / MOMENTS IN FRAME</div><h2>YOUR DAY,<br/><i>held still.</i></h2><p>Every celebration has a rhythm. We build the story from photographs that let you feel it again.</p><a href="/work">EXPLORE THE ARCHIVE <ArrowUpRight size={16}/></a></div>
   <div className="film-frame"><img src="/media/couple-5.jpg" alt="Candid wedding moment captured in Karnataka"/><span>UKP / WEDDING STORY</span></div>
  </section>

  <section className="services-new">
   <div className="section-index">06 / WHAT WE DO</div>
   <div className="services-title"><h2>THE<br/><i>experience.</i></h2><p>From the first conversation to the final gallery, everything is built around your story.</p></div>
   <div className="service-lines"><div><b>01</b><h3>Weddings</h3><span>FULL DAY / INTIMATE / DESTINATION</span></div><div><b>02</b><h3>Pre-Weddings</h3><span>EDITORIAL / NATURAL / STORY-LED</span></div><div><b>03</b><h3>Portraits</h3><span>COUPLES / FAMILIES / EDITORIAL</span></div></div>
  </section>

  <section className="about-new">
   <div className="about-image"><img src="/media/logo.jpg" alt="Uttara Karnataka Photography"/></div>
   <div><div className="section-index">07 / ABOUT UKP</div><h2>NOT A STUDIO.<br/><i>A STORYTELLER.</i></h2><p>Uttara Karnataka Photography is about honest frames, warm people and the details that make a celebration yours. Based in Karnataka and available wherever the story takes us.</p><div className="about-facts"><span><b>3.9K+</b>INSTAGRAM COMMUNITY</span><span><b>384+</b>STORIES SHARED</span></div></div>
  </section>

  <section id="contact" className="contact-new">
   <div className="section-index">08 / LET'S MAKE SOMETHING</div>
   <div className="contact-grid"><div><h2>Have a date<br/><i>in mind?</i></h2><p>Tell us what you're planning. We'll take it from there.</p></div><div className="contact-actions"><a className="big-contact" href={wa} target="_blank" rel="noreferrer"><span>START ON WHATSAPP</span><MessageCircle size={26}/></a><a href={`tel:+${CONTACT_PHONE}`}><Phone size={15}/> +91 86608 83238</a><a href={INSTAGRAM} target="_blank" rel="noreferrer"><Instagram size={15}/> INSTAGRAM</a></div></div>
  </section>

  <footer className="new-footer"><div className="footer-brand">UKP<small>UTTARA KARNATAKA PHOTOGRAPHY</small></div><div>WEDDINGS · PRE-WEDDINGS · PORTRAITS</div><div>© {new Date().getFullYear()} / KARNATAKA, INDIA</div></footer>
 </main>
}