// Contatos provisórios: troque aqui quando o cliente passar os dados reais.
// shortcut: wa.me sem número abre o WhatsApp para escolher o contato; ponha o número (5581XXXXXXXXX) após "wa.me/" quando houver.
const MSG = "Olá, PC Elétrica! Preciso de um eletricista.";
export const WHATSAPP_URL = `https://wa.me/?text=${encodeURIComponent(MSG)}`;

export const MAIN_ACTION = "Chamar no WhatsApp";

// side: which side of the dot the name sits on (l, r, t).
// Cidades provisórias da Região Metropolitana (confirmar com o cliente). x/y no viewBox 0 0 600 520 do mapa.
export const CITIES = [
  { name: "Igarassu", x: 418, y: 42, side: "l" },
  { name: "Abreu e Lima", x: 392, y: 104, side: "r" },
  { name: "Paulista", x: 442, y: 150, side: "l" },
  { name: "Olinda", x: 452, y: 206, side: "r" },
  { name: "Camaragibe", x: 300, y: 228, side: "t" },
  { name: "São Lourenço da Mata", x: 196, y: 238, side: "l" },
  { name: "Recife", x: 420, y: 262, side: "r" },
  { name: "Jaboatão dos Guararapes", x: 378, y: 352, side: "r" },
  { name: "Moreno", x: 236, y: 360, side: "l" },
  { name: "Cabo de Santo Agostinho", x: 330, y: 462, side: "r" },
];
