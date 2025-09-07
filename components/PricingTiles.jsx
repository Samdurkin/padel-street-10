export function PricingTiles(){
  const tiles=[
    ['Pay-as-you-play','Peak 1h GBP60 · Off-peak 1h GBP50','Book'],
    ['Packs','Squad 6 GBP330 · Squad 12 GBP648','View options'],
    ['Memberships','Plus GBP100 · Club GBP60 · Junior GBP30','See benefits']
  ]
  return (
    <div className="grid md:grid-cols-3 gap-4">
      {tiles.map(([h,p,cta])=> (
        <div key={h} className="bg-white rounded-xl border border-black/10 p-5">
          <h3 className="font-semibold text-base">{h}</h3>
          <p className="text-sm opacity-80 mt-1">{p}</p>
          <button className="btn btn-outline mt-3">{cta}</button>
        </div>
      ))}
    </div>
  )
}