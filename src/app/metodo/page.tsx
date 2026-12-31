import { PageHero } from "@/components/page-hero";
import { method } from "@/data/site";
import { ContactCta } from "@/components/contact-cta";

const text = [
  "Compreender o problema, o lugar, as pessoas e a oportunidade.",
  "Desenvolver conhecimento técnico antes de assumir compromissos.",
  "Transformar estudo em exercícios, modelos e projetos com revisão.",
  "Registrar decisões, dificuldades, resultados e lições aprendidas.",
  "Revisar o que funcionou e melhorar o próximo passo.",
];
export const metadata = { title: "Método OKA" };

export default function Page() {
  return <>
    <PageHero eyebrow="Método OKA / em desenvolvimento" title="Aprender. Fazer. Documentar. Evoluir." text="Nosso método ainda está nascendo. Vamos construí-lo com experiências reais, revisão técnica e transparência." />
    <section className="shell py-20">
      {method.map((m, i) => (
        <article className="grid gap-4 border-t border-olive/15 py-9 md:grid-cols-[100px_1fr_1fr] md:items-center" key={m}>
          <span className="text-sm text-sand">0{i + 1}</span>
          <h2 className="font-display text-4xl font-semibold">{m}</h2>
          <p className="text-olive/60">{text[i]}</p>
        </article>
      ))}
    </section>
    <ContactCta />
  </>;
}
