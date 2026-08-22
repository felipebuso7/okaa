export function PageHero({eyebrow,title,text}:{eyebrow:string,title:string,text:string}){
  return <section className="relative overflow-hidden border-b border-cream/10 bg-olive text-cream">
    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(244,243,237,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(244,243,237,.045)_1px,transparent_1px)] bg-[size:60px_60px]"/>
    <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-sand/15 blur-3xl"/>
    <div className="shell relative py-20 md:py-28">
      <p className="eyebrow text-sand">{eyebrow}</p>
      <h1 className="display mt-5 max-w-4xl">{title}</h1>
      <p className="lede mt-7 max-w-2xl !text-cream/65">{text}</p>
    </div>
  </section>
}

