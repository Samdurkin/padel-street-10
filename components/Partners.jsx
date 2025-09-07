export function Partners(){
  const brands=['Adidas','Playtomic','Padel Tech','AFP Courts','LTA']
  return (
    <div className="bg-ps-cream/60 border border-ps-gold/50 rounded-xl p-4 flex flex-wrap gap-6 items-center justify-center">
      {brands.map(b=>(<span key={b} className="text-ps-dark/70 text-sm tracking-wide">{b}</span>))}
    </div>
  )
}