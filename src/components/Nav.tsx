"use client";

import { useState } from "react";
import { MAIN_ACTION, WHATSAPP_URL } from "@/lib/site";
import { scrollToId } from "@/components/SmoothScroll";

export const LINKS = [
  { href: "#servicos", label: "Serviços" },
  { href: "#trabalhos", label: "Trabalhos" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#area", label: "Área" },
  { href: "#perguntas", label: "Perguntas" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(href);
  };

  return (
    <>
      <a className="skip-link" href="#servicos" onClick={(e) => go(e, "#servicos")}>Pular para o conteúdo</a>
      <header className="nav">
        <div className="wrap">
          <a className="mark" href="#top" onClick={(e) => go(e, "#top")} aria-label="PC Elétrica, início">PC Elétrica</a>
          <ul className="nav__links">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a className="link" href={l.href} onClick={(e) => go(e, l.href)}>{l.label}</a>
              </li>
            ))}
          </ul>
          <div className="nav__end">
            <a className="btn btn--primary" href={WHATSAPP_URL} target="_blank" rel="noopener">
              {MAIN_ACTION} <span className="arrow" aria-hidden="true">→</span>
            </a>
            <button
              type="button"
              className="btn btn--secondary nav__menu"
              aria-expanded={open}
              aria-controls="menu-sheet"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? "Fechar" : "Menu"}
            </button>
          </div>
        </div>
      </header>
      <div id="menu-sheet" className="menu-sheet" hidden={!open}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)}>{l.label}</a>
        ))}
      </div>
    </>
  );
}
