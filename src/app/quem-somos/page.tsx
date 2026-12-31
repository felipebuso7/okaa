import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { pageMetadata } from "@/lib/metadata";
export const metadata=pageMetadata("A OKA","Conheça a origem, o propósito e os princípios da OKA Engenharia, uma marca que conecta engenharia, tecnologia e desenvolvimento.","/quem-somos");
const principles=[
  ["Conhecimento","Valorizar o conhecimento técnico, a pesquisa e a qualidade das decisões."],
  ["Tecnologia","Usar o BIM e a informação para apoiar decisões, não como um fim em si."],
  ["Planejamento","Entender riscos, viabilidade e recursos desde as primeiras etapas."],
  ["Pessoas","Priorizar relações transparentes, responsabilidade e cuidado com cada decisão."],
];
export default function Page(){return <>
  <PageHero eyebrow="A OKA" title="Antes de construir, é preciso entender." text="Uma empresa familiar que une engenharia, tecnologia e planejamento com atenção aos detalhes e uma visão de longo prazo." dark/>
  <section className="section-space"><div className="shell grid items-start gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-16">
    <div><p className="eyebrow text-kicker mb-5">Nossa origem</p><h2 className="section-title">Engenharia e tecnologia, com propósito.</h2></div>
    <div className="body-copy space-y-5 text-[1.1rem]">
      <p>A OKA nasce da aproximação entre a engenharia civil e a experiência em tecnologia de seu fundador. A marca reúne a visão de uma família que acredita no trabalho, na evolução contínua e na construção de algo duradouro.</p>
      <p>Seu propósito é aproximar conhecimento técnico, tecnologia e planejamento para apoiar decisões mais conscientes, do projeto à obra.</p>
      <p>Com olhar especial para o interior, a OKA tem como foco projetos, BIM, gestão de obras e desenvolvimento imobiliário. Cada oportunidade é avaliada a partir do contexto, da viabilidade e dos requisitos técnicos.</p>
    </div>
  </div></section>
  <section className="bg-[#e7d6c2] section-space"><div className="shell grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
    <div><p className="eyebrow text-kicker mb-5">Princípios</p><h2 className="section-title">O que orienta nossas escolhas.</h2></div>
    <dl className="border-b border-[#bba78f]">{principles.map(([name,desc])=><div key={name} className="grid gap-2 border-t border-[#bba78f] py-6 sm:grid-cols-[.65fr_1.35fr] sm:gap-6"><dt className="text-xl font-semibold">{name}</dt><dd className="body-copy">{desc}</dd></div>)}</dl>
  </div></section>
  <section className="section-space"><div className="shell grid gap-7 md:grid-cols-[1fr_.65fr] md:items-end">
    <blockquote className="section-title">Good things <em className="italic text-kicker">take time.</em></blockquote>
    <p className="body-copy">Acreditamos que boas decisões exigem tempo, método e cuidado. Construir com propósito é respeitar cada etapa do processo.</p>
  </div></section>
  <ContactCta/>
</>;}
