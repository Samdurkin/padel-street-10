import Link from 'next/link'
export function Header(){
  return (
    <header className="sticky top-0 z-50 bg-ps-dark text-white shadow-sm border-b border-white/10">
      <div className="container flex items-center justify-between h-20">
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="Padel Street" className="h-9 w-9 rounded-full" />
          <span className="text-xs tracking-[0.18em] uppercase opacity-90">Padel Street</span>
        </Link>
        <nav className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm">
            <li><Link href="/courts-pricing" className="hover:underline">Pricing</Link></li>
            <li><Link href="/coaching" className="hover:underline">Coaching</Link></li>
            <li><Link href="/events" className="hover:underline">Events</Link></li>
            <li><Link href="/cafe" className="hover:underline">Café</Link></li>
            <li><Link href="/about" className="hover:underline">About</Link></li>
            <li><Link href="/book" className="btn btn-primary">Book</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}