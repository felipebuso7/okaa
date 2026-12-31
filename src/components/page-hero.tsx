export function PageHero({eyebrow,title,text,dark=false}:{eyebrow:string;title:string;text:string;dark?:boolean}) {
  return <section className={`page-intro ${dark?"page-intro-dark":""}`}>
    <div className="shell">
      <p className={`eyebrow ${dark?"dark-kicker":"text-kicker"} mb-7`}>{eyebrow}</p>
      <div className="page-intro-grid">
        <h1 className="display">{title}</h1>
        <p className={`lede ${dark?"":"body-copy"}`}>{text}</p>
      </div>
    </div>
  </section>;
}
