'use client'
import {useEffect,useRef} from 'react'
export function useReveal<T extends HTMLElement>(){const ref=useRef<T|null>(null);useEffect(()=>{const el=ref.current;if(!el)return;const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){el.classList.add('is-visible');io.disconnect()}},{threshold:.08});io.observe(el);return()=>io.disconnect()},[]);return ref}
