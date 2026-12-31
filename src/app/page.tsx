import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { fronts, method } from "@/data/site";
import { ContactCta } from "@/components/contact-cta";

export default function Home() {
  return <>
    <section className="relative min-h-[82vh] overflow-hidden bg-ink text-cream bg-[linear-gradient(rgba(242,237,228,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(242,237,228,.06)_1px,transparent_1px)] bg-[size:48px_48px]">
      <div className="absolute -right-40 -top-40 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(185,111,77,.35),transparent_68%)]" />
      <div className="shell relative flex min-h-[82vh] flex-col justify-center py-20">
        <p className="eyebrow inline-flex w-fit items-center gap-2 rounded-full border border-cream/20 bg-white/5 px-3 py-2"><i className="h-2 w-2 rounded-full bg-sand" /> OKA / Engenharia & Desenvolvimento</p>
        <h1 className="display mt-7 max-w-6xl">Toda grande ideia<br /><span className="text-sand">tem um começo.</span></h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-cream/70">Estamos construindo a OKA. Um projeto que une engenharia, tecnologia, criatividade e vontade de fazer diferente. Acompanhe o aprendizado, os bastidores e os primeiros passos — sem atalhos.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/quem-somos" className="button gap-2 bg-lime text-cream">Conheça nossa história <ArrowUpRight size={15} /></Link>
          <Link href="/escola" className="button border border-cream/25 text-cream">Projeto Escola #001</Link>
        </div>
        <div className="mt-14 flex flex-wrap gap-2">
          {[["01", "aprender"], ["02", "criar"], ["03", "evoluir"]].map(([a, b]) => (
            <div key={a} className="min-w-44 rounded-xl border border-cream/10 bg-white/5 px-5 py-3">
              <b className="block font-display text-xl">{a}</b><small className="text-[10px] text-cream/55">{b}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="bg-olive py-24 text-cream" id="atuacao">
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div><p className="eyebrow text-sand">Onde queremos chegar</p><h2 className="mt-4 font-display text-5xl font-semibold leading-none tracking-[-.055em] md:text-7xl">Uma visão.<br />Muitas possibilidades.</h2></div>
          <p className="max-w-sm text-sm leading-6 text-cream/65">Estas são as áreas que queremos desenvolver com o tempo. Estamos construindo a base técnica para cada etapa.</p>
        </div>
        <div className="mt-12 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {fronts.map((f, i) => (
            <Link href="/frentes" key={f.name} className="group min-h-56 rounded-2xl border border-cream/10 bg-white/[.035] p-7 transition hover:-translate-y-1 hover:border-sand/50">
              <div className="flex justify-between"><span className="font-display text-[10px] font-bold text-sand">NOSSA VISÃO</span><span className="text-xs text-cream/35">0{i + 1}</span></div>
              <h3 className="mt-14 font-display text-2xl font-semibold tracking-[-.04em]">{f.name}</h3>
              <p className="mt-3 text-sm leading-6 text-cream/60">{f.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
    <section className="shell grid gap-14 py-24 lg:grid-cols-2">
      <div>
        <p className="eyebrow">Método OKA / em construção</p>
        <h2 className="mt-5 font-display text-5xl font-semibold leading-none tracking-[-.055em] md:text-7xl">Aprender.<br />Fazer. Evoluir.</h2>
        <p className="lede mt-7 text-base">Uma maneira de trabalhar que nasce da prática: estudar, experimentar, registrar e melhorar a cada etapa.</p>
      </div>
      <ol>{method.map((m, i) => (
        <li key={m} className="flex items-center gap-5 border-t border-olive/15 px-1 py-5">
          <span className="text-xs font-bold text-lime">0{i + 1}</span><span className="font-display text-2xl font-semibold">{m}</span>
        </li>
      ))}</ol>
    </section>
    <section className="bg-sand">
      <div className="shell grid gap-12 py-20 md:grid-cols-2 md:items-end">
        <div><p className="eyebrow">OKA Escola / Projeto #001</p><h2 className="mt-5 font-display text-6xl font-semibold leading-[.9] tracking-[-.06em]">Nosso primeiro projeto começa com aprendizado.</h2></div>
        <div className="rounded-2xl bg-cream p-8">
          <b className="font-display text-xl">Do primeiro estudo ao primeiro modelo.</b>
          <p className="mt-4 leading-7 text-olive/70">Vamos documentar a jornada de desenvolvimento de um projeto residencial de estudo: decisões, Revit, BIM, desafios e aprendizados. Sem apresentar estudos como obras executadas.</p>
          <Link href="/escola" className="mt-5 inline-block text-sm font-semibold underline underline-offset-4">Conheça o Projeto Escola</Link>
        </div>
      </div>
    </section>
    <ContactCta />
  </>;
}
