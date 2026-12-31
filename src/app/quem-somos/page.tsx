import { ContactCta } from "@/components/contact-cta";

export const metadata = { title: "A OKA" };

export default function Page() {
  return <>
    <section className="bg-ink text-cream">
      <div className="shell py-24 md:py-32">
        <p className="eyebrow text-sand">A OKA / Nossa história</p>
        <h1 className="display mt-6 max-w-5xl">Antes de construir,<br /><span className="text-sand">é preciso entender.</span></h1>
        <p className="mt-8 max-w-xl text-lg leading-8 text-cream/70">O lugar. As pessoas. Os números. As oportunidades. E os caminhos que queremos aprender a percorrer.</p>
      </div>
    </section>
    <section className="shell grid gap-14 py-24 md:grid-cols-[.7fr_1.3fr]">
      <div><p className="eyebrow">Quem somos</p><h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-[-.04em]">Uma empresa começando a construir sua própria história.</h2></div>
      <div className="space-y-7 text-lg leading-8 text-olive/75">
        <p>A OKA nasce do encontro entre engenharia, tecnologia, criatividade e empreendedorismo. Mais do que mostrar onde queremos chegar, queremos compartilhar o caminho.</p>
        <p>Estamos investindo em conhecimento técnico, BIM, projetos e processos, com transparência sobre o que já aprendemos e o que ainda precisamos desenvolver.</p>
        <p>Nosso objetivo é construir uma empresa familiar, responsável e humana, capaz de transformar boas oportunidades em espaços para viver melhor.</p>
      </div>
    </section>
    <section className="bg-sand">
      <div className="shell py-24">
        <p className="eyebrow">Em que acreditamos</p>
        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-olive/15 md:grid-cols-2">
          <p className="bg-cream p-8 font-display text-2xl font-semibold">Aprendizado antes de promessas.</p>
          <p className="bg-cream p-8 font-display text-2xl font-semibold">Tecnologia com propósito.</p>
          <p className="bg-cream p-8 font-display text-2xl font-semibold">Planejamento antes de improviso.</p>
          <p className="bg-cream p-8 font-display text-2xl font-semibold">Pessoas no centro das decisões.</p>
        </div>
      </div>
    </section>
    <section className="shell py-24 text-center">
      <p className="eyebrow">O começo de uma jornada</p>
      <blockquote className="mx-auto mt-8 max-w-5xl font-display text-4xl font-semibold leading-tight tracking-[-.045em] md:text-6xl">Good things take time.<br /><span className="text-lime">Great things are built.</span></blockquote>
      <p className="mx-auto mt-8 max-w-2xl leading-7 text-olive/60">Sem um portfólio inventado ou promessas grandiosas. Com trabalho, estudo e projetos que poderão ser acompanhados desde o primeiro passo.</p>
    </section>
    <ContactCta />
  </>;
}
