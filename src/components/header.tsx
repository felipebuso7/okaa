"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./logo";
import { fronts,links } from "@/data/site";

export function Header() {
  const path=usePathname();
  const [open,setOpen]=useState(false);
  const [frontsOpen,setFrontsOpen]=useState(false);
  const menuButton=useRef<HTMLButtonElement>(null);
  const frontsButton=useRef<HTMLButtonElement>(null);
  const frontsBox=useRef<HTMLDivElement>(null);
  const close=()=>{setOpen(false);setFrontsOpen(false);};
  useEffect(()=>{close();},[path]);
  useEffect(()=>{
    const handleKey=(e:KeyboardEvent)=>{
      if(e.key==="Escape") {
        if(frontsOpen){setFrontsOpen(false);frontsButton.current?.focus();}
        if(open){setOpen(false);menuButton.current?.focus();}
      }
    };
    const handlePointer=(e:PointerEvent)=>{if(frontsBox.current&&!frontsBox.current.contains(e.target as Node))setFrontsOpen(false);};
    document.addEventListener("keydown",handleKey);
    document.addEventListener("pointerdown",handlePointer);
    return()=>{document.removeEventListener("keydown",handleKey);document.removeEventListener("pointerdown",handlePointer);};
  },[open,frontsOpen]);
  return <header className="header">
    <div className="shell header-row">
      <Logo/>
      <nav aria-label="Navegação principal" className="hidden items-center gap-8 lg:flex">
        <Link className="navlink" href="/quem-somos" aria-current={path==="/quem-somos"?"page":undefined}>A OKA</Link>
        <div ref={frontsBox} className="relative flex items-center">
          <Link className="navlink" href="/frentes" aria-current={path==="/frentes"?"page":undefined} onClick={close}>Frentes de atuação</Link>
          <button ref={frontsButton} type="button" className="flex h-11 w-9 items-center justify-center" aria-label="Ver todas as frentes" aria-expanded={frontsOpen} aria-controls="nav-frentes" onClick={()=>setFrontsOpen(v=>!v)}><ChevronDown size={15} aria-hidden="true"/></button>
          {frontsOpen&&<div id="nav-frentes" className="header-menu absolute left-0 top-full min-w-64 p-2">
            {fronts.map(f=><Link key={f.id} href={`/frentes#${f.id}`} onClick={close} className="block px-4 py-3 text-sm hover:underline">{f.name}</Link>)}
            <Link className="block border-t border-[#d0c9bc] px-4 py-3 text-sm font-semibold hover:underline" href="/servicos" onClick={close}>Áreas de interesse</Link>
          </div>}
        </div>
        {links.slice(2,4).map(l=><Link key={l.href} href={l.href} aria-current={path===l.href?"page":undefined} className="navlink">{l.label}</Link>)}
        <Link className="button button-dark" href="/contato" aria-current={path==="/contato"?"page":undefined}>Contato <ArrowUpRight size={16} aria-hidden="true"/></Link>
      </nav>
      <button ref={menuButton} type="button" className="flex min-h-11 items-center gap-3 px-2 text-sm font-semibold lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open?"Fechar menu":"Abrir menu"} onClick={()=>setOpen(v=>!v)}>{open?"Fechar":"Menu"} {open?<X size={22} aria-hidden="true"/>:<Menu size={22} aria-hidden="true"/>}</button>
    </div>
    {open&&<nav id="mobile-menu" aria-label="Navegação móvel" className="header-menu max-h-[calc(100dvh-68px)] overflow-y-auto lg:hidden">
      <div className="shell py-4">
        {links.map(l=><Link key={l.href} href={l.href} onClick={close} aria-current={path===l.href?"page":undefined} className="flex min-h-12 items-center justify-between border-b border-[#d0c9bc] py-3 text-base">{l.label}<ArrowUpRight size={16} aria-hidden="true"/></Link>)}
        <Link href="/servicos" onClick={close} className="flex min-h-12 items-center justify-between py-3 text-base">Áreas de interesse<ArrowUpRight size={16} aria-hidden="true"/></Link>
      </div>
    </nav>}
  </header>;
}
