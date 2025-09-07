export function Section({ title, children }){
  return (
    <section className="py-14 md:py-20">
      <div className="container max-w-6xl">
        {title && <h2 className="section mb-8">{title}</h2>}
        {children}
      </div>
    </section>
  )
}