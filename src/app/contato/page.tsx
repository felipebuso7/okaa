import { Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/page-hero";

export const metadata={title:"Contato"};
const whatsappUrl="https://wa.me/5511982559062";

export default function Page(){return <>
  <PageHero eyebrow="Contato" title="Vamos conversar sobre o seu próximo projeto?" text="Escolha o canal mais prático. Nossa equipe está pronta para entender sua oportunidade."/>
  <section className="shell py-16 md:py-24">
    <div className="grid gap-4 md:grid-cols-2">
      <a href={whatsappUrl} target="_blank" rel="noreferrer" className="group flex min-h-52 flex-col justify-between rounded-2xl bg-olive p-7 text-cream transition hover:-translate-y-1 md:p-9">
        <MessageCircle className="text-sand" size={30}/><div><p className="eyebrow text-sand">WhatsApp</p><h2 className="mt-3 font-display text-3xl font-semibold tracking-[-.04em]">(11) 98255-9062</h2><p className="mt-3 text-sm text-cream/55">Iniciar uma nova conversa</p></div>
      </a>
      <a href="mailto:contato@okaa.com.br" className="group flex min-h-52 flex-col justify-between rounded-2xl border border-olive/10 bg-white/40 p-7 transition hover:-translate-y-1 hover:border-sand md:p-9">
        <Mail className="text-sand" size={30}/><div><p className="eyebrow text-olive/55">E-mail</p><h2 className="mt-3 break-all font-display text-2xl font-semibold tracking-[-.04em] sm:text-3xl">contato@okaa.com.br</h2><p className="mt-3 text-sm text-olive/50">Enviar um e-mail para a OKAA</p></div>
      </a>
    </div>
    <div className="mt-12 flex flex-col gap-6 border-t border-olive/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
      <div><p className="eyebrow text-sand">Acompanhe a OKAA</p><p className="mt-2 text-sm text-olive/55">Engenharia, BIM, tecnologia e projetos em movimento.</p></div>
      <div className="flex gap-3">
        <a href="https://www.instagram.com/okaa.engenharia/" target="_blank" rel="noreferrer" aria-label="Instagram da OKAA" className="flex h-12 w-12 items-center justify-center rounded-full bg-olive text-white transition hover:-translate-y-1 hover:bg-sand"><Instagram size={21}/></a>
        <a href="https://www.linkedin.com/company/okaa-engenharia/" target="_blank" rel="noreferrer" aria-label="LinkedIn da OKAA" className="flex h-12 w-12 items-center justify-center rounded-full bg-olive text-white transition hover:-translate-y-1 hover:bg-sand"><Linkedin size={21}/></a>
      </div>
    </div>
  </section>
</>}

