# next-motion — kit de animação cinematográfica

Base reutilizável: **Next.js 16 (App Router) + Tailwind 4 + GSAP/ScrollTrigger + Lenis**.
As regras de animação ficam no [CLAUDE.md](CLAUDE.md) (Lenis no scroll, GSAP no movimento, ritmo cinematográfico).

```powershell
npm install
npm run dev
```

## O que tem aqui

| Arquivo | O que é | Reusar como |
| --- | --- | --- |
| `src/lib/gsap.ts` | Registra `ScrollTrigger` e `useGSAP` uma vez | Copiar igual. Componentes importam o gsap daqui |
| `src/components/SmoothScroll.tsx` | Instância única do Lenis, rodando no ticker do GSAP e sincronizada com o ScrollTrigger | Copiar igual e envolver o `<body>` no `layout.tsx` |
| `src/components/Hero.tsx` | Hero fullscreen: vídeo em loop, fase de tensão (linha + contador), headline revelada palavra por palavra, indicador de scroll que some, botão de pausar o vídeo | Trocar textos, vídeo e fontes |
| `src/components/CameraSection.tsx` | Seção fixada com câmera 3D (dolly com `perspective`), elementos entrando com 0.2s entre cada e vindo de profundidades diferentes | Trocar conteúdo, ajustar `end` e `scrub` |
| `src/app/layout.tsx` + `globals.css` | Fontes (Big Shoulders + IBM Plex Mono) e tokens `ink` / `bone` | Trocar pela identidade do novo projeto |
| `public/hero.mp4`, `hero-poster.jpg` | Vídeo provisório (gerado com ffmpeg) | Substituir pelo vídeo real |

## Levar para um projeto novo

1. `npx create-next-app@latest nome --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm`
2. `npm i gsap @gsap/react lenis`
3. Copiar `CLAUDE.md`, `src/lib/gsap.ts` e `src/components/SmoothScroll.tsx`, e envolver o `<body>` com `<SmoothScroll>`.
4. Copiar os componentes que forem úteis (`Hero`, `CameraSection`) e trocar conteúdo e tokens.

## Armadilhas já resolvidas (não repetir)

- **Pin "pulando" no celular:** sem `syncTouch: true`, o Lenis não controla o toque. O scroll vira nativo (compositor) e o ScrollTrigger aplica o pin um frame atrasado. A correção está no `SmoothScroll.tsx`, só para toque, e o desktop fica igual.
- **Acento cortado no reveal (Ê, Ã, Ç):** máscara `overflow-hidden` com folga vertical (`pt-[0.2em] -mt-[0.2em]`) e palavra começando em `yPercent: 140`, não 110, senão o acento aparece antes da palavra. O `SplitText` com `mask` cortava acento.
- **Câmera 3D cortando ou ampliando o quadro final:** a profundidade (`data-z`) é o *ponto de partida* de cada elemento. Ele voa até `z: 0` e termina no tamanho real. Só o decorativo do fundo fica em `z` negativo fixo.
- **Seção fixada maior que a tela no mobile:** espaçamentos menores só nas classes base, mantendo `md:` com os valores do desktop.
- **Movimento reduzido:** `gsap.matchMedia()` / `matchMedia` no hero. Sem pin, sem tween, conteúdo visível, vídeo pausado. Lenis sem smooth.
- **Vídeo em loop no fundo** precisa de botão de pausar (WCAG 2.2.2).
- **Testar animação:** se o Windows estiver com "Efeitos de animação" desligado, o navegador mostra a versão reduzida. No Playwright: `set-reduced-motion no-preference`. Para toque real no mobile, use `Input.dispatchTouchEvent` via CDP (`synthesizeScrollGesture` não rola em headless).

## Pendências

- Textos, vídeo e a seção vazia no fim do `page.tsx` são provisórios.
- Não testado em celular físico.
