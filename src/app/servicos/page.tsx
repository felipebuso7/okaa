import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { fronts } from "@/data/site";
import { ContactCta } from "@/components/contact-cta";
import { pageMetadata } from "@/lib/metadata";
export const metadata=pageMetadata("Soluções e escopos","Conheça os escopos que orientam as frentes da OKA Engenharia, da concepção ao desenvolvimento imobiliário.","/servicos");
export default function Page(){return <>
  <PageHero eyebrow="Soluções e escopos" title="Escopos para cada etapa." text="Conheça os escopos que orientam as frentes da OKA. Cada demanda é analisada individualmente, considerando viabilidade, disponibilidade e responsabilidade técnica aplicável."/>
  <section className="section-space"><div className="shell">
    {fronts.map(f=><article key={f.id} className="grid gap-6 border-t border-[#d0c9bc] py-8 md:grid-cols-[.8fr_1.2fr] md:gap-12">
      <div><h2 className="subheading">{f.name}</h2><Link href={`/frentes#${f.id}`} className="text-link mt-3">Ver frente <ArrowUpRight size={14} aria-hidden="true"/></Link></div>
      <ul className="grid gap-0 sm:grid-cols-2">{f.services.map(s=><li key={s} className="border-b border-[#d0c9bc] py-4 text-base">{s}</li>)}</ul>
    </article>)}
    <p className="body-copy mt-9 max-w-2xl">Tem uma demanda específica? Entre em contato para avaliarmos o contexto, os requisitos e as possibilidades de atendimento.</p>
  </div></section>
  <ContactCta/>
</>;}
