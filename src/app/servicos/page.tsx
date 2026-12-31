import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { fronts } from "@/data/site";
import { ContactCta } from "@/components/contact-cta";
import { pageMetadata } from "@/lib/metadata";
export const metadata=pageMetadata("Áreas de interesse","Escopos em estudo na trajetória da OKA Engenharia, organizados por frente de atuação.","/servicos");
export default function Page(){return <>
  <PageHero eyebrow="Áreas de interesse" title="O campo de trabalho que queremos desenvolver." text="Os escopos a seguir fazem parte do planejamento da OKA. A disponibilidade de cada serviço será avaliada conforme a experiência, a habilitação e a responsabilidade técnica necessárias."/>
  <section className="section-space"><div className="shell">
    {fronts.map(f=><article key={f.id} className="grid gap-6 border-t border-[#d0c9bc] py-8 md:grid-cols-[.8fr_1.2fr] md:gap-12">
      <div><h2 className="subheading">{f.name}</h2><Link href={`/frentes#${f.id}`} className="text-link mt-3">Ver frente <ArrowUpRight size={14} aria-hidden="true"/></Link></div>
      <ul className="grid gap-0 sm:grid-cols-2">{f.services.map(s=><li key={s} className="border-b border-[#d0c9bc] py-4 text-base">{s}</li>)}</ul>
    </article>)}
    <p className="body-copy mt-9 max-w-2xl">Para conversar sobre uma possibilidade de colaboração, entre em contato. Avaliaremos o contexto e os requisitos do trabalho antes de assumir compromissos.</p>
  </div></section>
  <ContactCta/>
</>;}
