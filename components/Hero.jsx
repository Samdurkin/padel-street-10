import Link from 'next/link'
export function Hero(){
  return (
    <section className="relative isolate hero-texture">
      <div className="absolute inset-0 bg-ps-cream/95" aria-hidden />
      <div className="absolute top-0 inset-x-0 h-[4px] bg-ps-gold" aria-hidden />
      <div className="container relative flex flex-col items-center text-center pt-16 pb-40 md:pt-18 md:pb-48">
        <img src="/logo.png" alt="Padel Street London" className="w-[340px] h-[340px] rounded-full shadow-sm" />
        <img src="/adidas.png" alt="adidas" className="mt-3 h-6 opacity-90" />
        <p className="mt-3 text-xs uppercase tracking-[0.18em] text-ps-olive">6 INDOOR COURTS · COACHING · CAFÉ & BAR</p>
        <div className="mt-5 flex gap-3">
          <Link href="/book" className="btn btn-primary">Book Now</Link>
          <Link href="/courts-pricing" className="btn btn-outline">See Pricing</Link>
        </div>
      </div>
    </section>
  )
}