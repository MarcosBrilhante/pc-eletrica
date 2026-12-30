# PC Elétrica

Landing page animada para a PC Elétrica, que presta serviços elétricos para casas, condomínios e lojas na Região Metropolitana do Recife.

**[Ver o site](https://marcosbrilhante.github.io/pc-eletrica/)**

## A página

O objetivo é gerar confiança e levar a visita para uma conversa no WhatsApp. O visual parte da capa de um folheto de cordel, com uma lâmpada em 3D na abertura e uma rede elétrica animada no fundo.

As seções apresentam os serviços, as etapas do atendimento, a área atendida e as perguntas frequentes.

## Decisões

- **Movimento reduzido.** Os componentes animados respeitam `prefers-reduced-motion`.
- **Alternativa ao 3D.** Uma versão estática da lâmpada aparece quando não há WebGL.
- **Site estático.** O build exporta arquivos estáticos, publicados no GitHub Pages pelo GitHub Actions.

As regras de design estão no [DESIGN.md](DESIGN.md). Os créditos das fotos estão em [credits.html](https://marcosbrilhante.github.io/pc-eletrica/credits.html).

## Tecnologias

Next.js 16, React 19, TypeScript, Tailwind CSS 4, GSAP, Lenis e Three.js (React Three Fiber).

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

| Comando | O que faz |
| --- | --- |
| `npm run build` | Gera a versão estática em `out` |
| `npm run lint` | Roda o ESLint |
