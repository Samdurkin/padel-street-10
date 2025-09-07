export function Footer(){
  return (
    <footer className="mt-16 border-t border-black/10">
      <div className="container py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="" className="h-7 w-7 rounded-full" />
          <span className="text-xs">© Padel Street London</span>
        </div>
        <div className="text-xs opacity-70">Opening 2025 · Indoor courts · Coaching · Café</div>
      </div>
    </footer>
  )
}