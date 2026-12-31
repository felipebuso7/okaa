import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { fronts,method } from "@/data/site";
import { ContactCta } from "@/components/contact-cta";

export default function Home(){
  return <>
    <section className="oka-hero" aria-labelledby="home-title">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker">Engenharia <span aria-hidden="true">/</span> BIM <span aria-hidden="true">/</span> Desenvolvimento</p>
          <h1 id="home-title" className="hero-title">
            Toda grande <span>ideia tem um</span> <em>começo.</em>
          </h1>
          <p className="hero-description">Engenharia, tecnologia e planejamento, unidos por uma visão: transformar boas ideias em projetos bem estruturados.</p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/quem-somos">Conheça a OKA <ArrowUpRight size={18} aria-hidden="true"/></Link>
            <Link className="text-link" href="/escola">Projeto Escola #001 <ArrowUpRight size={16} aria-hidden="true"/></Link>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-art-grid"/>
          <div className="hero-art-circle"/>
          <div className="hero-art-plane"/>
          <div className="hero-art-frame"/>
          <div className="hero-art-axis hero-art-axis-x"/>
          <div className="hero-art-axis hero-art-axis-y"/>
          <div className="hero-art-diagonal"/>
          <div className="hero-art-corner"/>
        </div>
      </div>
    </section>
    <section className="section-space" id="atuacao">
      <div className="shell grid items-start gap-10 lg:grid-cols-[.73fr_1.27fr] lg:gap-20">
        <div>
          <p className="eyebrow text-kicker mb-5">Frentes de atuação</p>
          <h2 className="section-title">Do projeto ao empreendimento.</h2>
          <p className="body-copy mt-5 max-w-sm">Seis frentes que conectam projeto, informação, planejamento, construção e desenvolvimento imobiliário.</p>
          <Link href="/frentes" className="text-link mt-5">Conheça nossas frentes <ArrowUpRight size={15} aria-hidden="true"/></Link>
        </div>
        <div className="front-index">
          {fronts.map(f=><Link href={`/frentes#${f.id}`} key={f.id}><h3>{f.name}</h3><p>{f.description}</p><ArrowUpRight size={20} aria-hidden="true"/></Link>)}
        </div>
      </div>
    </section>
    <section className="bg-[#45483b] text-[#f2ede4] section-space">
      <div className="shell">
        <div className="grid items-end gap-6 md:grid-cols-[1.2fr_.8fr]">
          <div><p className="eyebrow dark-kicker mb-5">Método OKA</p><h2 className="section-title">Clareza em cada etapa.</h2></div>
          <p className="dark-copy max-w-lg">Uma abordagem que organiza necessidades, critérios técnicos, decisões e documentação ao longo de cada projeto.</p>
        </div>
        <ol className="process-grid mt-12">{method.map((m,i)=><li key={m.name}><span className="eyebrow dark-kicker">{String(i+1).padStart(2,"0")}</span><h3 className="mt-3 text-lg font-semibold">{m.name}</h3><p className="mt-3 text-sm leading-6 text-[#e0dacc]">{m.description}</p></li>)}</ol>
        <Link href="/metodo" className="text-link mt-7">Conheça o Método OKA <ArrowUpRight size={15} aria-hidden="true"/></Link>
      </div>
    </section>
    <section className="section-space">
      <div className="shell">
        <div className="project-sheet">
          <div className="flex flex-col justify-between gap-5">
            <p className="eyebrow text-kicker">OKA Escola · Projeto de estudo</p>
            <p className="project-number">#001</p>
            <p className="body-copy">Estudo residencial · 2027</p>
          </div>
          <div>
            <h2 className="section-title">Do terreno ao modelo BIM.</h2>
            <p className="body-copy mt-5 max-w-lg">Estudo residencial com roteiro de viabilidade, concepção, modelagem BIM, quantitativos e planejamento. Acompanhe seu desenvolvimento.</p>
            <Link href="/escola" className="text-link mt-6">Conheça o Projeto Escola <ArrowUpRight size={15} aria-hidden="true"/></Link>
          </div>
        </div>
      </div>
    </section>
    <ContactCta/>
  </>;
}
