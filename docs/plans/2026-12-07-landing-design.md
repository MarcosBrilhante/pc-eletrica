# PC Elétrica: landing page animada (design)

Data: 2026-12-07 · Status: aguardando aprovação

## Intenção

A **PC Elétrica** faz serviços elétricos em geral na **Região Metropolitana do Recife** (Recife, Olinda, Jaboatão, Paulista, Camaragibe e arredores) **há mais de 10 anos**. É a empresa do pai do Marcos. O site existe para que quem tem um problema elétrico em casa, no condomínio ou na loja **confie e chame no WhatsApp**. As animações pesadas servem para mostrar uma empresa caprichosa e moderna, sem cara de panfleto.

## Público

Decidido pelo usuário: **casas, apartamentos, condomínios e comércios**. Não é industrial. Tom: o eletricista de confiança da família e do síndico, direto, com o "nós" de quem atende pessoalmente.

## Metas

1. Deixar claro em 3 segundos o que é: eletricista, Grande Recife, +10 anos.
2. CTA de WhatsApp sempre a um toque (botão fixo no mobile).
3. Movimento 3D/cinematográfico que impressione e conte "a energia chegando".
4. Funcionar bem no celular, onde está a maior parte do público.

## Não-metas

- Agendamento online, orçamento por formulário, blog, área do cliente, multi-página.
- Painel ou CMS. O conteúdo fica no código.

## Anti-metas (falha mesmo se funcionar)

- Animação que esconda ou atrase o botão de contato ou o telefone.
- Clichê de eletricista: amarelo-raio genérico, ícone de raio clip-art, foto de banco "homem sorrindo com capacete".
- Travar o celular. A cena 3D precisa de versão leve no mobile e um fallback estático.
- Prometer o que não dá para comprovar (certificações, números de clientes inventados). Números provisórios ficam marcados.

## Restrições

- Base: kit `Desenvolvimento/next-motion` (Next 16, Tailwind 4, GSAP/ScrollTrigger, Lenis), seguindo as regras do `CLAUDE.md` do kit: Lenis no scroll, GSAP em todo movimento, ≥ 0.6s, só eases power3/expo, `prefers-reduced-motion` respeitado.
- Fluxo do usuário: impeccable (shape) → design-taste-frontend (construção + gate) → impeccable (critique/polish) → gate de novo → improve-animations → playwright (desktop + mobile).
- Sem logo, cores nem fotos próprias. **Identidade criada do zero** e aprovada pelo usuário antes da construção. **Fotos provisórias** com licença livre, marcadas para troca.
- WhatsApp, Instagram e telefone **provisórios**, centralizados em um arquivo de constantes.

## Abordagens consideradas

| | Abordagem | Trade-off |
|---|---|---|
| **A (escolhida)** | Kit next-motion + cena WebGL real (Three.js via `@react-three/fiber`) | Mais impacto, mais peso e trabalho. Mobile simplificado |
| B | Kit next-motion só com 3D em CSS/GSAP e vídeo no hero | Mais leve, menos "uau" |
| C | HTML único | Foge do kit e limita as animações |

Escolha do usuário: **A**, com "animação pesada liberada".

## Estrutura da página (minha proposta)

1. **Hero com cena 3D.** Fundo escuro. Uma lâmpada (ou um disjuntor) 3D que começa apagada e **acende conforme o scroll/entrada**, com brilho e faíscas/partículas de energia. Headline revelada palavra por palavra (técnica do kit, sem cortar acentos). Por exemplo: "Energia segura pra sua casa, há mais de 10 anos". CTA WhatsApp + "Ver serviços".
2. **O fio.** Um traço SVG que nasce no hero e **se desenha com o scroll** pela página toda, passando pelas seções como um circuito, e "acende" cada seção quando chega nela.
3. **Serviços (seção de câmera 3D do kit, fixada).** Cards vindo de profundidades diferentes: instalação e reforma elétrica, quadro de distribuição/disjuntores, manutenção preventiva/corretiva, iluminação (LED, decorativa, externa), tomadas/chuveiro/ar-condicionado (pontos), atendimento a condomínios, **emergência em horário comercial** (não é 24h; nunca escrever "24h").
4. **Números.** Contadores animados: "+10 anos", cidades atendidas, serviços realizados (provisório e marcado).
5. **Como funciona.** 3 passos (chama no WhatsApp → visita/orçamento → serviço com garantia), revelados em sequência.
6. **Área atendida.** Mapa estilizado da RMR (SVG próprio, não Google Maps) com as cidades acendendo em sequência.
7. **Galeria de trabalhos.** Fotos provisórias com parallax/zoom no scroll.
8. **CTA final + rodapé.** "Chama a PC Elétrica" grande, WhatsApp, Instagram, horário.
9. **Botão WhatsApp fixo** no mobile, sempre visível.

## Minhas decisões (podem ser corrigidas)

- **Identidade:** wordmark tipográfico "PC Elétrica" e paleta escura (grafite/azul-noite) com **um** acento de luz quente (âmbar/cobre de filamento), em vez do amarelo-raio. A proposta final sai do passo impeccable shape e vai para aprovação.
- **3D:** `three` + `@react-three/fiber` + `@react-three/drei`. Propriedades da cena (intensidade da luz, rotação, câmera) são **animadas por GSAP/ScrollTrigger**, não por loops próprios, para obedecer à regra do kit. O idle (respiração da luz) também usa GSAP yoyo com ease power3.
- **Mobile:** menos partículas, DPR limitado, sem pós-processamento pesado. Com `prefers-reduced-motion` ou sem WebGL, mostra uma imagem estática da lâmpada acesa.
- **Copy:** português do Brasil, coloquial nordestino leve ("pra", "chama no zap") sem exagero.
- **Hospedagem:** pronto para Vercel. Deploy só com pedido do usuário.
- **Projeto em** `Desenvolvimento/pc-eletrica`.

## Deixado para quem constrói

- Modelo 3D: geometria procedural (lathe para o bulbo + filamento) ou modelo CC0 em glTF, o que ficar melhor.
- Escolha exata das fotos provisórias e das fontes, dentro da direção aprovada.
- Ordem fina e timing das animações, dentro das regras de ritmo.

## Respostas do usuário (builder check)

- Emergência: sim, **só em horário comercial**.
- Garantia do serviço: **sim** (pode aparecer no "Como funciona").

## Pendências do usuário (não bloqueiam)

- Número de WhatsApp, Instagram, horário de atendimento, cidades exatas.
- Fotos reais e números reais (serviços feitos) para trocar os provisórios.
