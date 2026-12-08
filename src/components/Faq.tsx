import Fio from "@/components/Fio";

const QA = [
  { q: "Vocês atendem emergência?", a: "Sim, em horário comercial. Fora desse horário não temos plantão, então chame assim que o expediente abrir." },
  { q: "O serviço tem garantia?", a: "Tem. Todo serviço feito pela PC Elétrica sai com garantia, e o prazo é combinado junto com o orçamento." },
  { q: "Quais cidades vocês atendem?", a: "Recife e as cidades da Região Metropolitana, como Olinda, Jaboatão dos Guararapes, Paulista e Camaragibe." },
  { q: "Vocês atendem condomínios?", a: "Sim. Cuidamos da parte elétrica das áreas comuns, dos quadros gerais, da garagem e dos corredores." },
  { q: "Fazem serviço em indústria?", a: "Não. Nosso trabalho é em casas, apartamentos, condomínios e comércios." },
  { q: "Como peço um orçamento?", a: "Chame no WhatsApp, conte o problema e mande uma foto se puder. A gente combina a visita e passa o valor." },
];

export default function Faq() {
  return (
    <section id="perguntas" className="section ground-news" style={{ ["--h" as string]: 1 }}>
      <div className="wrap faq__grid">
        <Fio />
        <div className="sec-head faq__head">
          <h2>Perguntas frequentes</h2>
          <p className="muted">O que mais perguntam antes de chamar a PC Elétrica.</p>
        </div>
        <div className="faq">
          {QA.map((x) => (
            <details key={x.q}>
              <summary>
                {x.q}
                <span className="plus" aria-hidden="true">+</span>
              </summary>
              <p className="muted">{x.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
