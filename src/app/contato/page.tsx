import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
export const metadata=pageMetadata("Contato","Converse com a OKA Engenharia por e-mail ou WhatsApp. São Paulo, Brasil.","/contato");
export default function Page(){return <>
  <PageHero eyebrow="Contato" title="Vamos conversar." text="Conte-nos sobre seu projeto, terreno ou necessidade. Vamos conhecer o contexto e avaliar como a OKA pode contribuir." dark/>
  <section className="section-space"><div className="shell grid gap-12 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
    <div><p className="eyebrow text-kicker mb-4">OKA Engenharia</p><h2 className="subheading">Pontos de contato.</h2><p className="body-copy mt-5">{site.location}</p></div>
    <div className="border-b border-[#d0c9bc]">
      <a href={`mailto:${site.email}`} className="group grid grid-cols-[1fr_auto] items-center gap-4 border-t border-[#d0c9bc] py-7"><div className="min-w-0"><p className="eyebrow text-kicker mb-3">E-mail</p><p className="break-words text-[clamp(1.15rem,3vw,2rem)] font-medium group-hover:underline">{site.email}</p><p className="body-copy mt-2">Enviar uma mensagem</p></div><ArrowUpRight size={25} aria-hidden="true"/></a>
      <a href={site.whatsapp} target="_blank" rel="noreferrer" className="group grid grid-cols-[1fr_auto] items-center gap-4 border-t border-[#d0c9bc] py-7"><div><p className="eyebrow text-kicker mb-3">WhatsApp</p><p className="text-[clamp(1.15rem,3vw,2rem)] font-medium group-hover:underline">{site.phone}</p><p className="body-copy mt-2">Iniciar uma conversa</p></div><ArrowUpRight size={25} aria-hidden="true"/></a>
    </div>
  </div></section>
</>;}
