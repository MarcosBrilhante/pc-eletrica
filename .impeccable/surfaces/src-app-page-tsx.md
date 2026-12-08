---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

Surface: landing page única (src/app/page.tsx). Mode: Persuade.
Audience: casas, apartamentos, condomínios e comércios da RMR, chegando pelo celular. Ação: conversar no WhatsApp. Prova: 10+ anos, garantia, emergência em horário comercial, área atendida. Nada de números inventados.

## Direction contract

PALETTE CHANGE (2026-12-07, pedido do usuário via paleta-landing-page.md): a identidade cromática passou do cordel laranja para grafite escuro (#0e1111 / #232b2b / #353839 / #3b444b / #414a4c, neutros claros #f5f7f7 / #c4cccd / #aab4b5 / #899596; luz da lâmpada #ece6d6). Estrutura, tipografia, conteúdo, movimento e 3D mantidos; a gravura virou xilogravura de fio branco (traço claro sobre grafite). Onde OWN-WORLD abaixo cita laranja, tinta preta ou amarelo, vale esta paleta.

ADAPTATIONS (cited, shipped): (1) H1 names the category ("Eletricista para casas, condomínios e lojas") in Zilla Slab 400, because the governing build skill (design-taste-frontend copy.md rule 1 and layout-v4.md §5: "headlines at --display-weight 400 on product, service and place") requires it; the wood face carries the name inside the cover plate and set large in the closing (not full wrap width: the CTA holds the right column). (2) The hero subtitle is a prose lead carrying the hard fact ("Há mais de 10 anos…"), not a verse line: copy.md bans metaphor/poetry in the hero; the cordel verse lives in the #avisos statement. (3) Services are unnumbered rows with a woodcut plate each: seven unordered services carry no sequence and the craft floor refuses decorative numbering; the 1-2-3 steps keep numbers. (4) The stamp CTA has a double cut rule, no grain or rotation: design-taste-frontend fails print/grain on service pages and tilted elements.

THESIS: A PC Elétrica contada como um folheto de cordel pernambucano, com uma lâmpada gravada que acende de verdade. Recusa o site padrão de eletricista (foto de equipe, amarelo-raio, cards com ícone) e também o escuro com neon cinematográfico.

OWN-WORLD: Papel de capa de cordel laranja (#F5853A, clareado de #F07A2E para o texto em tinta chegar a 7:1) como chão das seções principais, com papel-jornal cinza (#D9D6CC) nas seções de leitura. Tinta preta (#15120F) em tudo: traço, hachura, tipo. A única cor quente fora do papel é a luz do filamento (#FFE27A) quando ela acende. Ilustração em xilogravura: traço e hachura SVG, nunca preenchimento chapado. Fotos provisórias em cor natural, emolduradas em traço grosso de tinta (duotone recusado: a regra de construção do usuário reprova tratamento de impressão em fotos de serviço); elas revelam do cinza para a cor uma vez. Componentes como peças de prensa: bordas de traço grosso, carimbos, numeração de folheto.

STORY: O visitante abre a capa, vê a lâmpada acender e entende "eletricista da Grande Recife há mais de 10 anos". Rola pelas estrofes do folheto (os serviços como peças numeradas, como funciona, a área atendida acendendo cidade por cidade) e fecha no carimbo do WhatsApp.

FIRST VIEWPORT: Capa de folheto em tela cheia sobre papel laranja. No topo, a numeração do folheto e o local ("Grande Recife · PE"). "PC ELÉTRICA" em tipo de madeira gigante, ocupando a largura. Ao centro-direita, a lâmpada 3D (WebGL) renderizada com shader de hachura de gravura, apagada, que acende na entrada e no scroll. Uma linha de cordel em verso como subtítulo. CTA "Chamar no WhatsApp" como carimbo preto, acima da dobra no mobile. Botão fixo de WhatsApp no mobile.

FORM: candidato 5 de 7 da minha lista ancorada (Cordel/xilogravura nordestina). seed:8f13132ccae401a6. Raises: luz como único acento quente (Nixie); serviços como peças numeradas com diagrama (Molde); hierarquia só por escala (Espécime); letras do título se montando como blocos de madeira na prensa (Tempestade).

Signature interaction: o fio de tinta que se desenha com o scroll pela página, ligando as estrofes, e a lâmpada gravada que acende. Motion grammar: GSAP + Lenis, ≥0.6s, power3/expo; entradas como prensa (bloco desce e assenta); reduced-motion mostra a lâmpada acesa estática.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
