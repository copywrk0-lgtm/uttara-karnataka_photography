'use client'

import {FormEvent, useState} from 'react'
import Link from 'next/link'
import {ArrowUpRight, Instagram, MessageCircle} from 'lucide-react'

const photos = Array.from({length:9},(_,i)=>`/media/editorial-${i+1}.jpg`)
const wedding = Array.from({length:5},(_,i)=>`/media/couple-${i+1}.jpg`)

export default function Home(){
  const [sent,setSent]=useState(false)

  function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault()
    const data=new FormData(e.currentTarget)
    const text=[
      'Hi Uttara Karnataka Photography! I\'d like to enquire about a shoot.',
      `Name: ${data.get('name')}`,
      `Date: ${data.get('date')}`,
      `Event: ${data.get('event')}`,
      `Location: ${data.get('location')}`,
      `Tell us more: ${data.get('message')}`,
    ].join('\\n')
    window.open(`https://wa.me/918660883238?text=${encodeURIComponent(text)}`,'_blank','noopener,noreferrer')
    setSent(true)
  }

  return <main className="reference-site">
    <header className="ref-nav">
      <Link href="/" className="ref-logo">UK <small>PHOTO</small></Link>
      <nav><a href="#stories">WEDDINGS</a><a href="#films">PORTRAITS</a><a href="#films">FILMS</a></nav>
      <a href="#contact" className="ref-enquire">ENQUIRE ↗</a>
    </header>

    <section className="ref-hero">
      <div className="ref-hero-copy">
        <span>01 / THE ARCHIVE</span>
        <h1>Weddings</h1>
        <p>Stories gathered in light, movement and memory.</p>
      </div>
      <div className="ref-prints">
        {wedding.concat(photos.slice(0,4)).map((src,i)=><button key={src} className={`ref-print rp-${i+1}`}><img src={src} alt="Wedding story frame"/><b>{String(i+1).padStart(2,'0')}</b></button>)}
      </div>
      <div className="ref-bottom"><span>MOVE THROUGH THE ARCHIVE</span><span>30 FRAMES</span></div>
    </section>

    <section className="ref-intro">
      <div className="ref-intro-image"><img src="/media/editorial-5.jpg" alt="Wedding portrait"/></div>
      <div className="ref-intro-copy"><span>FROM THE FIRST GLANCE</span><h2>From the first glance to the final frame, every story is built from little things.</h2></div>
    </section>

    <section id="films" className="ref-films">
      <div className="ref-films-head"><span>02 / FILMS</span><h2>Films, <i>in motion.</i></h2><p>Moving images for the moments that deserve more than a still.</p></div>
      <div className="film-cards">
        {[['/media/couple-2.jpg','THE CEREMONY'],['/media/editorial-4.jpg','THE BRIDE'],['/media/couple-4.jpg','AFTER DARK']].map(([src,label],i)=><article key={src} className={`film-card fc-${i+1}`}><img src={src} alt={label}/><div className="film-shade"/><span>0{i+1}</span><strong>{label}</strong><em>UK PHOTOGRAPHY AND FILMS</em></article>)}
      </div>
    </section>

    <section id="stories" className="ref-collage">
      <div className="ref-collage-head"><span>03 / THE DETAILS</span><h2>Every frame<br/><i>holds a feeling.</i></h2></div>
      <div className="collage-grid">
        {photos.map((src,i)=><figure key={src} className={`cg-${i+1}`}><img src={src} alt="Editorial wedding photograph"/><figcaption>0{i+1} / STORY FRAME</figcaption></figure>)}
      </div>
    </section>

    <section className="ref-statement">
      <span>04 / THE WAY WE SEE IT</span>
      <h2>For the moments<br/>you’ll remember<br/><i>without trying.</i></h2>
      <p>Uttara Karnataka Photography documents weddings and portraits with a quiet, cinematic eye. Based in Karnataka · Available for stories across India.</p>
    </section>

    <section id="contact" className="ref-contact">
      <div className="ref-contact-head"><span>05 / LET'S MAKE SOMETHING</span><h2>Tell us about<br/><i>your day.</i></h2></div>
      <form onSubmit={submit} className="ref-form">
        <label>YOUR NAME<input name="name" required placeholder="Your name"/></label>
        <label>DATE<input name="date" type="date"/></label>
        <label>EVENT<select name="event" defaultValue=""><option value="" disabled>Select one</option><option>Wedding</option><option>Pre-wedding</option><option>Portrait</option><option>Other</option></select></label>
        <label>LOCATION<input name="location" placeholder="City / venue"/></label>
        <label className="form-wide">TELL US A LITTLE MORE<textarea name="message" rows={4} placeholder="What are you planning?"/></label>
        <button type="submit">SEND ENQUIRY <ArrowUpRight size={15}/></button>
        {sent && <small className="sent-note">Opening WhatsApp with your enquiry…</small>}
      </form>
    </section>

    <footer className="ref-footer"><span>UK PHOTO</span><span>WEDDINGS · PORTRAITS · FILMS</span><span>© {new Date().getFullYear()} UK PHOTO</span></footer>
  </main>
}
