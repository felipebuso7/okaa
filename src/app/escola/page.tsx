import { PageHero } from "@/components/page-hero";
import { studyStages } from "@/data/site";
import { ContactCta } from "@/components/contact-cta";
import { pageMetadata } from "@/lib/metadata";
export const metadata=pageMetadata("OKA Escola — Projeto #001","Explore o roteiro de estudo do Projeto Escola #001: terreno, conceito, modelagem BIM e documentação.","/escola");
export default function Page(){return <>
  <PageHero eyebrow="OKA Escola" title="Conhecimento que se constrói." text="A OKA Escola é o espaço dedicado a estudos de engenharia, tecnologia, BIM e documentação de processos. Uma iniciativa para compartilhar conhecimento com transparência."/>
  <section className="section-space"><div className="shell">
    <div className="project-sheet">
      <div className="flex flex-col justify-between gap-6"><p className="eyebrow text-kicker">Projeto Escola</p><p className="project-number">#001</p><div><p className="font-semibold">Estudo residencial</p><p className="body-copy mt-2">Projeto conceitual · 2027</p></div></div>
      <div><h2 className="section-title">Do terreno ao modelo BIM.</h2><p className="body-copy mt-5 max-w-xl">O Projeto Escola #001 propõe um estudo residencial que percorre viabilidade, concepção, BIM, quantitativos e planejamento. Seu objetivo é explorar a relação entre decisões de projeto, informações e etapas construtivas.</p><p className="body-copy mt-5 max-w-xl">O roteiro está disponível abaixo. Os materiais serão compartilhados à medida que cada etapa de estudo for desenvolvida e revisada.</p></div>
    </div>
    <div className="mt-16 grid gap-8 lg:grid-cols-[.65fr_1.35fr] lg:gap-20">
      <div><p className="eyebrow text-kicker mb-4">Roteiro de estudo</p><h2 className="subheading">Etapas do estudo.</h2></div>
      <ol className="border-b border-[#d0c9bc]">{studyStages.map((s,i)=><li className="grid grid-cols-[40px_1fr] gap-4 border-t border-[#d0c9bc] py-6" key={s.title}><span className="eyebrow text-kicker pt-1">{String(i+1).padStart(2,"0")}</span><div><h3 className="text-lg font-semibold">{s.title}</h3><p className="body-copy mt-2">{s.description}</p></div></li>)}</ol>
    </div>
  </div></section>
  <ContactCta/>
</>;}
