import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export function ContactCta() {
  return <section className="border-t border-[#d0c9bc] bg-[#e7d6c2]">
    <div className="shell flex flex-col items-start justify-between gap-8 py-12 md:flex-row md:items-center md:py-16">
      <div><p className="eyebrow text-kicker mb-3">Contato</p><h2 className="subheading max-w-3xl">Vamos conversar sobre o que vem a seguir?</h2></div>
      <Link href="/contato" className="button button-dark shrink-0">Fale com a OKA <ArrowUpRight size={16} aria-hidden="true"/></Link>
    </div>
  </section>;
}
