'use client'
import { Section } from '../../components/Section'
export const metadata = { title: 'Book — Padel Street' }
export default function Book(){
  const venue = process.env.NEXT_PUBLIC_PLAYTOMIC_VENUE_ID || ''
  const src = venue ? `https://playtomic.io/venues/${venue}?embed=true` : ''
  return (
    <Section title="Book a court">
      <div className="rounded-xl border border-black/10 overflow-hidden bg-white">
        {src ? (
          <iframe title="Playtomic" src={src} className="w-full h-[820px]" />
        ) : (
          <div className="p-6 text-sm opacity-80">Add <code>NEXT_PUBLIC_PLAYTOMIC_VENUE_ID</code> in Vercel → Settings → Environment Variables.</div>
        )}
      </div>
    </Section>
  )
}
