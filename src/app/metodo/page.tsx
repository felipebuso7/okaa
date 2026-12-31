import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { method } from "@/data/site";
import { ContactCta } from "@/components/contact-cta";
import { pageMetadata } from "@/lib/metadata";
export const metadata=pageMetadata("Método OKA","Conheça as cinco etapas do Método OKA: entender, planejar, desenvolver, documentar e evoluir.","/metodo");
export default function Page(){return <>
  <PageHero eyebrow="Método OKA" title="Método para transformar ideias." text="Uma abordagem que conecta análise, planejamento, desenvolvimento, documentação e revisão para orientar cada decisão de projeto." dark/>
  <section className="section-space"><div className="shell grid gap-12 lg:grid-cols-[.65fr_1.35fr] lg:gap-20">
    <div><p className="eyebrow text-kicker mb-5">Processo</p><h2 className="section-title">Cinco etapas, uma evolução contínua.</h2><p className="body-copy mt-5">A proposta do Método OKA é organizar informações, alinhar decisões e promover a melhoria contínua, respeitando os requisitos de cada etapa.</p></div>
    <ol className="border-b border-[#d0c9bc]">{method.map((m,i)=><li key={m.name} className="grid grid-cols-[45px_1fr] gap-x-5 gap-y-3 border-t border-[#d0c9bc] py-7 md:grid-cols-[50px_.72fr_1fr] md:items-start"><span className="eyebrow text-kicker pt-1">{String(i+1).padStart(2,"0")}</span><h3 className="text-xl font-semibold">{m.name}</h3><p className="body-copy col-start-2 md:col-start-auto">{m.description}</p></li>)}</ol>
  </div></section>
  <section className="bg-[#e7d6c2]"><div className="shell grid gap-7 py-12 md:grid-cols-[1fr_auto] md:items-center"><div><p className="eyebrow text-kicker mb-4">Aplicação prática</p><h2 className="subheading">Projeto Escola: o método aplicado ao estudo.</h2></div><Link href="/escola" className="button button-outline justify-self-start">Projeto #001 <ArrowUpRight size={16} aria-hidden="true"/></Link></div></section>
  <ContactCta/>
</>;}
