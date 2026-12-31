import { PageHero } from "@/components/page-hero";
import { ContactCta } from "@/components/contact-cta";

export const metadata = { title: "OKA Escola | Projeto #001" };

export default function Page() {
  return <>
    <PageHero eyebrow="OKA Escola / Projeto #001" title="Aprender fazendo. Evoluir compartilhando." text="Nosso laboratório de aprendizado: do primeiro exercício no Revit à construção de um projeto de estudo, com erros, revisões e descobertas pelo caminho." />
    <section className="shell grid gap-6 py-20 md:grid-cols-2">
      <article className="card">
        <p className="eyebrow text-sand">Projeto Escola #001</p>
        <h2 className="mt-5 font-display text-4xl font-semibold">Do terreno ao projeto.</h2>
        <p className="lede mt-5 text-base">Um estudo residencial autoral para exercitar viabilidade, projeto, BIM, quantitativos e planejamento. É um projeto de aprendizagem, não uma obra executada.</p>
      </article>
      <article className="card">
        <p className="eyebrow text-sand">OKA Escola</p>
        <h2 className="mt-5 font-display text-4xl font-semibold">Os bastidores também fazem parte.</h2>
        <p className="lede mt-5 text-base">Vamos registrar o processo de aprendizado e compartilhar o que realmente produzirmos, sem apresentar exercícios como experiência profissional consolidada.</p>
      </article>
    </section>
    <ContactCta />
  </>;
}
