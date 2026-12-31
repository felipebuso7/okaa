import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site,links } from "@/data/site";
export function Footer() {
  return <footer className="footer">
    <div className="shell grid gap-10 py-14 md:grid-cols-[1.05fr_.9fr_1fr] md:gap-12 md:py-16">
      <div>
        <Link href="/" aria-label="OKA Engenharia — início"><Image src="/oka-footer-seal.webp" alt="Selo OKA Engenharia — Projetos, Design, BIM e Obra" width={1536} height={1024} sizes="265px" className="h-auto w-[265px] max-w-full"/></Link>
        <p className="footer-info mt-3 max-w-xs text-sm leading-6">Engenharia, tecnologia e desenvolvimento. Uma visão integrada do projeto à construção.</p>
      </div>
      <div>
        <p className="eyebrow dark-kicker">Explore</p>
        <nav aria-label="Navegação do rodapé" className="footer-info mt-4 grid gap-1 text-sm">
          {links.filter(l=>l.href!=="/contato").map(l=><Link className="block min-h-9 py-2" key={l.href} href={l.href}>{l.label}</Link>)}
          <Link className="block min-h-9 py-2" href="/servicos">Soluções e escopos</Link>
        </nav>
      </div>
      <div>
        <p className="eyebrow dark-kicker">Contato</p>
        <div className="footer-info mt-4 grid gap-2 text-sm">
          <a className="min-h-9 break-words py-2" href={`mailto:${site.email}`}>{site.email}</a>
          <a className="min-h-9 py-2" href={site.whatsapp} target="_blank" rel="noreferrer">WhatsApp: {site.phone}</a>
          <p className="mt-2 border-t border-[#72766a] pt-4">{site.location}</p>
        </div>
        <Link className="button button-sand mt-6" href="/contato">Entrar em contato <ArrowUpRight size={15} aria-hidden="true"/></Link>
      </div>
    </div>
    <div className="border-t border-[#72766a]"><div className="shell footer-info flex flex-col gap-3 py-6 text-xs sm:flex-row sm:justify-between"><span>© {Math.max(2027,new Date().getFullYear())} OKA Engenharia.</span><span>Good things take time.</span></div></div>
  </footer>;
}
