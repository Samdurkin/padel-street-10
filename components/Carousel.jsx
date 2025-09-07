'use client'
import { useRef } from 'react'
import Link from 'next/link'

const items=[
  {title:'Courts',copy:'Indoor panoramic courts with pro lighting.',cta:'Book a court',href:'/book'},
  {title:'Coaching',copy:'1:1s, squads & women-first.',cta:'View coaching',href:'/coaching'},
  {title:'Socials',copy:'Mixers, ladders, tournaments.',cta:'See events',href:'/events'},
  {title:'Café & Bar',copy:'Coffee, pastries & sharing plates.',cta:'Explore café',href:'/cafe'}
]

export function Carousel(){
  const ref=useRef(null)
  const scroll=(d)=>{const el=ref.current;if(!el) return;el.scrollBy({left:d*(el.clientWidth*0.9),behavior:'smooth'})}
  return (
    <div className="relative">
      <div className="flex gap-4 overflow-x-auto snap-x scrollbar-none" ref={ref}>
        {items.map((it,i)=>(
          <div key={i} className="snap-start min-w-[82%] sm:min-w-[60%] md:min-w-[44%] lg:min-w-[32%] bg-white rounded-xl border border-black/10 p-5">
            <div className="aspect-[4/3] rounded-lg border border-black/10 bg-ps-olive/10 mb-3" />
            <h3 className="font-semibold text-base">{it.title}</h3>
            <p className="text-sm opacity-80 mt-1">{it.copy}</p>
            <Link href={it.href} className="btn btn-outline mt-3">{it.cta}</Link>
          </div>
        ))}
      </div>
      <div className="hidden md:flex absolute inset-y-0 -left-2 items-center">
        <button onClick={()=>scroll(-1)} className="rounded-full border bg-white/90 px-2.5 py-1.5 text-sm">‹</button>
      </div>
      <div className="hidden md:flex absolute inset-y-0 -right-2 items-center">
        <button onClick={()=>scroll(1)} className="rounded-full border bg-white/90 px-2.5 py-1.5 text-sm">›</button>
      </div>
    </div>
  )
}