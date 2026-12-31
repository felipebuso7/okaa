import { Mail, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/page-hero";

export const metadata = { title: "Contato" };
const whatsappUrl = "https://wa.me/5511982559062";

export default function Page() {
  return <>
    <PageHero eyebrow="Contato" title="Boas ideias começam com boas conversas." text="Quer acompanhar essa jornada, trocar ideias ou conversar sobre uma possibilidade de parceria? Entre em contato." />
    <section className="shell py-16 md:py-24">
      <div className="grid gap-4 md:grid-cols-2">
        <a href={whatsappUrl} target="_blank" rel="noreferrer" className="group flex min-h-52 flex-col justify-between rounded-2xl bg-olive p-7 text-cream transition hover:-translate-y-1 md:p-9">
          <MessageCircle className="text-sand" size={30} />
          <div><p className="eyebrow text-sand">WhatsApp</p><h2 className="mt-3 font-display text-3xl font-semibold tracking-[-.04em]">(11) 98255-9062</h2><p className="mt-3 text-sm text-cream/55">Iniciar uma conversa</p></div>
        </a>
        <a href="mailto:contato@oka.eng.br" className="group flex min-h-52 flex-col justify-between rounded-2xl border border-olive/10 bg-white/40 p-7 transition hover:-translate-y-1 md:p-9">
          <Mail className="text-sand" size={30} />
          <div><p className="eyebrow text-sand">E-mail</p><h2 className="mt-3 font-display text-2xl font-semibold tracking-[-.04em] break-all md:text-3xl">contato@oka.eng.br</h2><p className="mt-3 text-sm text-olive/55">Enviar uma mensagem</p></div>
        </a>
      </div>
      <div className="mt-12 border-t border-olive/10 pt-8">
        <p className="eyebrow text-sand">Acompanhe a OKA</p>
        <p className="mt-2 text-sm text-olive/55">Novos perfis oficiais serão divulgados quando estiverem disponíveis.</p>
      </div>
    </section>
  </>;
}
