import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { fronts } from "@/data/site";
import { ContactCta } from "@/components/contact-cta";
import { pageMetadata } from "@/lib/metadata";
export const metadata=pageMetadata("Frentes de atuação","Conheça as seis frentes que compõem a visão de desenvolvimento da OKA: projetos, BIM, gestão, engenharia, desenvolvimento imobiliário e escola.","/frentes");
export default function Page(){return <>
  <PageHero eyebrow="Frentes de atuação" title="Uma visão de longo prazo." text="Projetos, BIM, gestão, construção e desenvolvimento imobiliário. As frentes abaixo representam competências que planejamos desenvolver, não um portfólio consolidado."/>
  <section className="section-space"><div className="shell grid gap-10 lg:grid-cols-[.55fr_1.45fr] lg:gap-20">
     <aside className="lg:sticky lg:top-[115px] lg:self-start"><p className="eyebrow text-kicker mb-4">Nesta página</p><nav aria-label="Frentes nesta página" className="grid gap-1 border-t border-[#d0c9bc]">{fronts.map(f=><a key={f.id} href={`#${f.id}`} className="flex min-h-11 items-center justify-between border-b border-[#d0c9bc] py-3 text-sm font-medium hover:underline">{f.name}<ArrowUpRight size={14} aria-hidden="true"/></a>)}</nav></aside>
     <div className="border-b border-[#d0c9bc]">
       {fronts.map(f=><article id={f.id} key={f.id} className="grid gap-5 border-t border-[#d0c9bc] py-9 md:grid-cols-[1.15fr_.85fr] md:gap-10 md:py-11"><div><h2 className="subheading">{f.name}</h2><p className="body-copy mt-4">{f.detail}</p></div><div><p className="eyebrow text-kicker mb-3">Áreas de interesse</p><ul className="grid gap-2 text-sm leading-6">{f.services.map(s=><li key={s} className="border-b border-[#d0c9bc] pb-2">{s}</li>)}</ul>{f.id==="lab"&&<Link className="text-link mt-4" href="/escola">Conheça a Escola <ArrowUpRight size={14} aria-hidden="true"/></Link>}</div></article>)}
     </div>
   </div></section>
   <ContactCta/>
</>;}
