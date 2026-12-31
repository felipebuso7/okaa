import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { pageMetadata } from "@/lib/metadata";
export const metadata=pageMetadata("A OKA","Conheça a origem, o propósito e a visão da OKA Engenharia, uma empresa familiar em desenvolvimento.","/quem-somos");
const principles=[
  ["Conhecimento","Construir repertório técnico antes de assumir novos compromissos."],
  ["Tecnologia","Usar o BIM e a informação para apoiar decisões, não como um fim em si."],
  ["Planejamento","Entender riscos, viabilidade e recursos desde as primeiras etapas."],
  ["Pessoas","Priorizar relações transparentes, responsabilidade e cuidado com cada decisão."],
];
export default function Page(){return <>
  <PageHero eyebrow="A OKA" title="Antes de construir, é preciso entender." text="Uma empresa familiar de engenharia e desenvolvimento que começa pela formação técnica, pela prática e pela vontade de fazer bem feito." dark/>
  <section className="section-space"><div className="shell grid items-start gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-16">
    <div><p className="eyebrow text-kicker mb-5">Nossa origem</p><h2 className="section-title">Engenharia e tecnologia, com propósito.</h2></div>
    <div className="body-copy space-y-5 text-[1.1rem]">
      <p>A OKA nasce da aproximação entre a engenharia civil e a experiência em tecnologia da informação de seu fundador. O projeto reúne também a visão de uma família que acredita no trabalho, na aprendizagem e na construção de algo duradouro.</p>
      <p>Em 2027, o foco é desenvolver competências em projetos, Revit e BIM, conhecer a realidade de obra e documentar o processo com transparência.</p>
      <p>Com o tempo, queremos atuar em gestão de obras, construção e desenvolvimento imobiliário, especialmente no interior. Cada nova frente dependerá de capacidade técnica, planejamento e experiência demonstrada.</p>
    </div>
  </div></section>
  <section className="bg-[#e7d6c2] section-space"><div className="shell grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
    <div><p className="eyebrow text-kicker mb-5">Princípios</p><h2 className="section-title">O que orienta nossas escolhas.</h2></div>
    <dl className="border-b border-[#bba78f]">{principles.map(([name,desc])=><div key={name} className="grid gap-2 border-t border-[#bba78f] py-6 sm:grid-cols-[.65fr_1.35fr] sm:gap-6"><dt className="text-xl font-semibold">{name}</dt><dd className="body-copy">{desc}</dd></div>)}</dl>
  </div></section>
  <section className="section-space"><div className="shell grid gap-7 md:grid-cols-[1fr_.65fr] md:items-end">
    <blockquote className="section-title">Good things <em className="italic text-kicker">take time.</em></blockquote>
    <p className="body-copy">Nossa prioridade é construir uma trajetória que possa ser acompanhada desde os primeiros estudos, sem atalhos nem promessas que ainda não podemos cumprir.</p>
  </div></section>
  <ContactCta/>
</>;}
