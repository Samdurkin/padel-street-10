export function USPBand(){
  const items=[
    ['Premium indoor courts','Pro lighting · Adidas surfaces'],
    ['Coaching for all levels','Beginner, squads, women-first'],
    ['Café & bar','Coffee, pastries, sharing plates']
  ]
  return (
    <div className="bg-white border-y border-black/10">
      <div className="container grid md:grid-cols-3 gap-6 py-6">
        {items.map(([h,p])=> (
          <div key={h} className="flex flex-col items-center text-center">
            <div className="h-10 w-10 rounded-full bg-ps-olive/10 border border-ps-olive/20" />
            <h3 className="mt-3 text-sm font-semibold">{h}</h3>
            <p className="text-xs opacity-70">{p}</p>
          </div>
        ))}
      </div>
    </div>
  )
}