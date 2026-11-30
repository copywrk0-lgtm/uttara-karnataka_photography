'use client'

import {FormEvent, useEffect, useState} from 'react'
import Link from 'next/link'
import {ArrowUpRight} from 'lucide-react'

const photos = Array.from({length:9},(_,i)=>`/media/editorial-${i+1}.jpg`)
const wedding = Array.from({length:5},(_,i)=>`/media/couple-${i+1}.jpg`)

const films = [
  {poster:'/media/couple-2.jpg',src:'/media/ceremony.mp4',label:'THE CEREMONY'},
  {poster:'/media/editorial-4.jpg',src:'/media/couple.mp4',label:'THE BRIDE'},
  {poster:'/media/couple-4.jpg',src:'/media/heritage.mp4',label:'AFTER DARK'},
]

export default function Home(){
  const [status,setStatus]=useState<'idle'|'sending'|'sent'|'error'>('idle')

  useEffect(()=>{
    const cards=Array.from(document.querySelectorAll<HTMLElement>('.film-card'))
    const cleanups=cards.map(card=>{
      const video=card.querySelector<HTMLVideoElement>('.film-video')
      const src=card.dataset.video
      if(!video || !src) return ()=>{}
      let active=false
      const enter=async()=>{
        if(!video.src) video.src=src
        active=true
        card.classList.add('is-playing')
        try{
          video.currentTime=0
          await video.play()
        }catch{
          card.classList.remove('is-playing')
        }
      }
      const leave=()=>{
        active=false
        video.pause()
        video.currentTime=0
        card.classList.remove('is-playing')
      }
      const touch=()=>{ if(active) leave(); else enter() }
      card.addEventListener('mouseenter',enter)
      card.addEventListener('mouseleave',leave)
      card.addEventListener('touchstart',touch,{passive:true})
      return()=>{
        card.removeEventListener('mouseenter',enter)
        card.removeEventListener('mouseleave',leave)
        card.removeEventListener('touchstart',touch)
      }
    })
    return()=>cleanups.forEach(fn=>fn())
  },[])

  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault()
    setStatus('sending')
    const form=e.currentTarget
    const data=new FormData(form)

    try{
      const response=await fetch('/api/enquiry',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({
          name:data.get('name'),
          email:data.get('email'),
          date:data.get('date'),
          event:data.get('event'),
          location:data.get('location'),
          message:data.get('message'),
          website:data.get('website'),
        }),
      })
      if(!response.ok) throw new Error('Submission failed')
      form.reset()
      setStatus('sent')
    }catch{
      setStatus('error')
    }
  }

  return <main className="reference-site">
    <header className="ref-nav">
      <Link href="/" className="ref-logo">UK <small>PHOTO</small></Link>
      <nav><a href="#stories">WEDDINGS</a><a href="#stories">PORTRAITS</a><a href="#films">FILMS</a></nav>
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
      <div className="ref-intro-image"><img src="/media/couple-1.jpg" alt="Wedding portrait"/></div>
      <div className="ref-intro-copy"><span>FROM THE FIRST GLANCE</span><h2>From the first glance to the final frame, every story is built from little things.</h2></div>
    </section>

    <section id="films" className="ref-films">
      <div className="ref-films-head"><span>02 / FILMS</span><h2>Films, <i>in motion.</i></h2><p>Moving images for the moments that deserve more than a still.</p></div>
      <div className="film-cards">
        {films.map((film,i)=><article key={film.label} className={`film-card fc-${i+1}`} data-video={film.src}>
          <img src={film.poster} alt={film.label}/>
          <video className="film-video" muted loop playsInline preload="metadata" poster={film.poster} aria-hidden="true"/>
          <div className="film-shade"/>
          <span>0{i+1}</span><strong>{film.label}</strong><em>UK PHOTOGRAPHY AND FILMS</em>
        </article>)}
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
        <label>EMAIL<input name="email" type="email" required placeholder="you@example.com"/></label>
        <label>DATE<input name="date" type="date"/></label>
        <label>EVENT<select name="event" defaultValue=""><option value="" disabled>Select one</option><option>Wedding</option><option>Pre-wedding</option><option>Portrait</option><option>Other</option></select></label>
        <label>LOCATION<input name="location" placeholder="City / venue"/></label>
        <label className="form-wide">TELL US A LITTLE MORE<textarea name="message" rows={4} placeholder="What are you planning?"/></label>
        <label className="form-trap" aria-hidden="true">WEBSITE<input name="website" tabIndex={-1} autoComplete="off"/></label>
        <button type="submit" disabled={status==='sending'}>{status==='sending'?'SENDING…':'SEND ENQUIRY'} <ArrowUpRight size={15}/></button>
        {status==='sent' && <small className="sent-note success">Thanks — your enquiry has been sent.</small>}
        {status==='error' && <small className="sent-note error">Something went wrong. Please try again or contact us directly.</small>}
      </form>
    </section>

    <footer className="ref-footer"><span>UK PHOTO</span><span>WEDDINGS · PORTRAITS · FILMS</span><span>© {new Date().getFullYear()} UK PHOTO</span></footer>
  </main>
}
