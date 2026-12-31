import Image from "next/image";
import Link from "next/link";

const links = [
  ["A OKA", "/quem-somos"],
  ["Nossa visão", "/frentes"],
  ["O que estamos aprendendo", "/servicos"],
  ["Método", "/metodo"],
  ["Escola", "/escola"],
];

export function Footer() {
  return (
    <footer className="bg-olive text-cream">
      <div className="shell grid gap-12 py-16 md:grid-cols-[1.2fr_.65fr_1fr]">
        <div>
          <Image
            src="/oka-footer-seal.webp"
            alt="Selo OKA Engenharia — Projetos, Design, BIM e Obra"
            width={1536}
            height={1024}
            sizes="288px"
            className="h-auto w-72 max-w-full object-contain"
          />
          <p className="mt-6 max-w-sm text-sm leading-6 text-cream/60">
            Uma jornada que une engenharia, tecnologia, criatividade e vontade de construir algo com significado.
          </p>
        </div>
        <div>
          <p className="eyebrow text-sand">Explore</p>
          <nav className="mt-5 flex flex-col items-start gap-3 text-sm text-cream/75">
            {links.map(([name, href]) => (
              <Link key={href} href={href} className="transition hover:text-sand">{name}</Link>
            ))}
          </nav>
        </div>
        <div>
          <p className="eyebrow text-sand">Vamos conversar?</p>
          <div className="mt-5 flex flex-col gap-3 text-sm text-cream/75">
            <a href="https://wa.me/5511982559062" target="_blank" rel="noreferrer" className="hover:text-sand">
              WhatsApp: (11) 98255-9062
            </a>
            <a href="mailto:contato@oka.eng.br" className="hover:text-sand">contato@oka.eng.br</a>
            <span className="mt-1 border-t border-cream/10 pt-4 text-cream/55">São Paulo / SP</span>
          </div>
          <Link href="/contato" className="button mt-7 bg-sand text-ink">Entrar em contato</Link>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="shell flex flex-col gap-2 py-5 text-xs text-cream/40 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} OKA Engenharia.</span>
          <span>Good things take time. Da oportunidade à entrega.</span>
        </div>
      </div>
    </footer>
  );
}
