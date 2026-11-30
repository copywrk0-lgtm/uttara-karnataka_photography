'use client'

import {useEffect, useRef} from 'react'
import Link from 'next/link'

const prints = [
  {src:'/media/couple-1.jpg', alt:'Bride by the water', cls:'archive-print p1'},
  {src:'/media/couple-2.jpg', alt:'Couple portrait', cls:'archive-print p2'},
  {src:'/media/couple-3.jpg', alt:'Wedding detail', cls:'archive-print p3'},
  {src:'/media/couple-4.jpg', alt:'Wedding portrait', cls:'archive-print p4'},
  {src:'/media/couple-5.jpg', alt:'Candid wedding portrait', cls:'archive-print p5'},
  {src:'/media/editorial-1.jpg', alt:'Editorial portrait', cls:'archive-print p6'},
  {src:'/media/editorial-2.jpg', alt:'Editorial portrait', cls:'archive-print p7'},
  {src:'/media/editorial-3.jpg', alt:'Editorial portrait', cls:'archive-print p8'},
]

export default function ArchiveHero(){
  const root=useRef<HTMLElement>(null)

  useEffect(()=>{
    const el=root.current
    if(!el) return
    const items=Array.from(el.querySelectorAll<HTMLElement>('.archive-print'))
    const move=(e:PointerEvent)=>{
      const rect=el.getBoundingClientRect()
      const x=(e.clientX-rect.left)/rect.width-.5
      const y=(e.clientY-rect.top)/rect.height-.5
      items.forEach((item,i)=>{
        const dx=x*(i%2? -16: 12)
        const dy=y*(i%3===0? 10: -8)
        item.style.setProperty('--px',dx.toFixed(2)+'px')
        item.style.setProperty('--py',dy.toFixed(2)+'px')
      })
    }
    const leave=()=>items.forEach(item=>{
      item.style.setProperty('--px','0px'); item.style.setProperty('--py','0px')
    })
    el.addEventListener('pointermove',move)
    el.addEventListener('pointerleave',leave)
    return()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave)}
  },[])

  return <section ref={root} className="archive-hero" aria-label="Wedding archive">
    <div className="archive-copy">
      <span className="archive-kicker">01 / THE ARCHIVE</span>
      <h1>Weddings</h1>
      <p>Stories gathered in light, movement and memory.</p>
    </div>

    <div className="archive-stage">
      {prints.map((p,i)=><button key={p.src} className={p.cls} aria-label={'Open '+p.alt}>
        <img src={p.src} alt={p.alt} draggable={false}/>
        <span>{String(i+1).padStart(2,'0')}</span>
      </button>)}
    </div>

    <div className="archive-footer">
      <span>MOVE THROUGH THE ARCHIVE</span>
      <Link href="#stories">30 FRAMES ↘</Link>
    </div>
  </section>
}
