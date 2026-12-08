@AGENTS.md

# next-motion

Next.js (App Router, `src/`) + TypeScript + Tailwind CSS.

## Regra de animação (obrigatória)

Toda animação usa **Lenis no scroll** e **GSAP no movimento**.

- **Scroll = Lenis.** Uma única instância de Lenis para o app inteiro. Nada de `scroll-behavior: smooth`, `window.scrollTo` animado, Locomotive ou outra lib de scroll suave. Scroll programático (âncoras, "voltar ao topo") passa por `lenis.scrollTo()`.
- **Movimento = GSAP.** Todo movimento é feito com `gsap` (tweens, timelines). Não usar Framer Motion/Motion, React Spring, anime.js, `@keyframes` CSS nem `transition` CSS para animar.
  - Exceção: microestados de hover/focus/active em CSS (`transition` em cor, opacidade, transform) são permitidos.
- **Animação ligada ao scroll = GSAP ScrollTrigger** (`gsap/ScrollTrigger`), sincronizado com o Lenis:
  - `lenis.on('scroll', ScrollTrigger.update)`
  - o RAF do Lenis roda pelo ticker do GSAP: `gsap.ticker.add((t) => lenis.raf(t * 1000))` + `gsap.ticker.lagSmoothing(0)` (com `autoRaf: false` no Lenis).
- **React:** animar dentro de `useGSAP()` (`@gsap/react`) com `scope`, para o cleanup ser automático. Componentes com animação são `'use client'`. Registrar plugins uma vez: `gsap.registerPlugin(useGSAP, ScrollTrigger)`.
- **Acessibilidade:** respeitar `prefers-reduced-motion` (usar `gsap.matchMedia()`; com movimento reduzido, desligar o smooth do Lenis e remover ou encurtar os tweens).
- Animar só `transform` e `opacity` sempre que possível.

## Ritmo cinematográfico (obrigatório)

Sites cinematográficos são lentos com intenção.

- **Duração mínima de 0.6s** para tudo que entra ou sai (tweens GSAP). Stagger e pausas (`"+=0.35"`) não são duração e podem ser menores.
- **Ease só da família `power3` ou `expo`** (`power3.out`, `power3.inOut`, `expo.out`, `expo.inOut`…). Nada de `none`/`linear`, `power1`, `power2`, `sine`, `back`, `elastic` etc., inclusive em animação com `scrub` e em loops.
- Exceção: microestados CSS de hover/focus (cor, opacidade) continuam rápidos (~200ms), porque são feedback e não entrada ou saída.

## Pacotes

- `gsap` (inclui ScrollTrigger), `@gsap/react`, `lenis`
