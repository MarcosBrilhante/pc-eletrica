"use client";

import { MAIN_ACTION, WHATSAPP_URL } from "@/lib/site";
import { LINKS } from "@/components/Nav";
import { scrollToId } from "@/components/SmoothScroll";

export default function Closing() {
  return (
    <footer id="contato" className="closing ground-paper">
      <div className="wrap closing__wrap">
        {/* close-type (dealt close-photo had no photograph that fits a Recife business): the h2, a line, the stamp, the name set wide */}
        <div className="closing__close">
          <div className="closing__head">
            <div>
              <h2>Chame a PC Elétrica pelo WhatsApp</h2>
              <p className="lead">Conte o problema e mande uma foto. Atendemos em horário comercial.</p>
            </div>
            <a className="btn btn--primary closing__btn" href={WHATSAPP_URL} target="_blank" rel="noopener">
              {MAIN_ACTION} <span className="arrow" aria-hidden="true">→</span>
            </a>
          </div>
          <p className="closing__word" aria-hidden="true">PC Elétrica</p>
        </div>
        {/* footer-visit: where we work, when, the links, the legal row */}
        <div className="closing__foot">
          <div className="closing__cols">
            <p className="closing__mark">Folheto da Grande Recife</p>
            <div>
              <h3 className="closing__label">Onde atendemos</h3>
              <p className="muted">Região Metropolitana do Recife, Pernambuco</p>
            </div>
            <div>
              <h3 className="closing__label">Quando</h3>
              <p className="muted">Horário comercial, emergências incluídas</p>
            </div>
            <ul className="closing__links">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    className="link"
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToId(l.href);
                    }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="closing__legal small muted">
            © {new Date().getFullYear()} PC Elétrica · <a className="link" href="/credits.html">Fotos via Wikimedia Commons</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
