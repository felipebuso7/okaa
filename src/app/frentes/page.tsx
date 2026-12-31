import { PageHero } from "@/components/page-hero";
import { fronts } from "@/data/site";
import { ContactCta } from "@/components/contact-cta";

const ids = ["projetos", "bim", "gestao", "engenharia", "incorporacao", "lab"];
export const metadata = { title: "Nossa visão" };

export default function Page() {
  return <>
    <PageHero eyebrow="Onde queremos chegar" title="Uma visão que cresce com a prática." text="Estas são as frentes que pretendemos desenvolver. Não representam serviços já consolidados: a OKA está construindo suas competências passo a passo." />
    <section className="shell my-20 grid gap-px bg-olive/10 py-px md:grid-cols-2">
      {fronts.map((f, i) => (
        <article id={ids[i]} key={f.name} className="scroll-mt-24 bg-cream p-8 md:p-12">
          <f.icon className="text-sand" />
          <p className="mt-8 text-xs text-olive/35">0{i + 1} / NOSSA VISÃO</p>
          <h2 className="mt-2 font-display text-4xl font-semibold">{f.name}</h2>
          <p className="lede mt-4 text-base">{f.description}</p>
          <div className="mt-7 flex flex-wrap gap-2">{f.services.map(s => <span className="rounded-full border border-olive/15 px-3 py-1 text-xs" key={s}>{s}</span>)}</div>
        </article>
      ))}
    </section>
    <ContactCta />
  </>;
}
