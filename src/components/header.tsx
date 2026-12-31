"use client";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "./logo";

const fronts = [
  ["OKA Projetos", "/frentes#projetos"],
  ["OKA BIM", "/frentes#bim"],
  ["OKA Gestão", "/frentes#gestao"],
  ["OKA Engenharia", "/frentes#engenharia"],
  ["OKA Desenvolvimento", "/frentes#incorporacao"],
  ["OKA Escola", "/frentes#lab"],
];
const links = [["Visão", "/frentes"], ["Método", "/metodo"], ["Escola", "/escola"]];

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="sticky top-0 z-50 border-b border-olive/10 bg-cream/95 backdrop-blur-xl">
      <div className="shell flex h-[68px] items-center justify-between md:h-24">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex">
          <Link href="/quem-somos" className="navlink">A OKA</Link>
          <div className="group relative py-9">
            <Link href="/frentes" className="navlink flex items-center gap-1">Nossa visão <ChevronDown size={13} /></Link>
            <div className="invisible absolute left-1/2 top-[82px] w-64 -translate-x-1/2 translate-y-2 rounded-xl border border-olive/10 bg-cream p-2 opacity-0 shadow-2xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              {fronts.map(([name, href]) => <Link key={href} href={href} className="block rounded-lg px-4 py-3 text-sm hover:bg-sand/20">{name}</Link>)}
            </div>
          </div>
          {links.slice(1).map(([name, href]) => <Link key={href} href={href} className="navlink">{name}</Link>)}
          <Link href="/contato" className="button button-dark">Vamos conversar</Link>
        </nav>
        <button className="rounded-lg border border-olive/15 p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <nav className="max-h-[calc(100vh-68px)] overflow-y-auto border-t border-olive/10 bg-cream px-4 py-4 lg:hidden">
          <Link onClick={close} href="/quem-somos" className="block border-b border-olive/10 py-3 text-base">A OKA</Link>
          <p className="eyebrow mt-4 text-olive/50">Nossa visão</p>
          {fronts.map(([name, href]) => <Link onClick={close} key={href} href={href} className="block py-1.5 pl-3 text-sm">{name}</Link>)}
          {links.slice(1).map(([name, href]) => <Link onClick={close} key={href} href={href} className="block border-b border-olive/10 py-3 text-base">{name}</Link>)}
          <Link onClick={close} href="/contato" className="button button-dark mt-4 w-full">Vamos conversar</Link>
        </nav>
      )}
    </header>
  );
}
