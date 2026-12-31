import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { fronts } from "@/data/site";
import { ContactCta } from "@/components/contact-cta";

export const metadata = { title: "Áreas de interesse" };

export default function Page() {
  return <>
    <PageHero eyebrow="Nossa trajetória" title="O que estamos estudando e planejando desenvolver." text="A OKA está no começo. Aqui mostramos áreas de interesse e uma visão de futuro, não um portfólio de serviços comprovados." />
    <section className="shell py-20">
      {fronts.map((f, i) => (
        <div key={f.name} className="grid gap-6 border-t border-olive/15 py-10 md:grid-cols-[.7fr_1.3fr]">
          <h2 className="font-display text-4xl font-semibold"><span className="mr-4 text-sm text-sand">0{i + 1}</span>{f.name}</h2>
          <div><p className="mb-5 text-olive/70">{f.description}</p><div className="grid gap-3 sm:grid-cols-3">{f.services.map(s => <div className="card !p-5" key={s}><p className="font-medium">{s}</p></div>)}</div></div>
        </div>
      ))}
      <p className="mt-8 text-sm text-olive/65">Para conversar sobre possibilidades de colaboração, <Link href="/contato" className="underline underline-offset-4">entre em contato</Link>. A disponibilidade técnica será avaliada caso a caso.</p>
    </section>
    <ContactCta />
  </>;
}
