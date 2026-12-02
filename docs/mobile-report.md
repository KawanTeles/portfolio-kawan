# Auditoria de mobile e responsividade

Gerado com `scripts/shots.mjs` (Playwright + Chromium), screenshots full-page em 360px, 390px, 768px, 1024px e 1440px, com rolagem em passos de 600px para disparar as animações `whileInView` antes de cada captura. Resultado bruto em `C:\tmp\shots\antes-*` (antes das correções) e `C:\tmp\shots\depois-*` (depois).

**Resultado do teste automático de overflow** (`document.documentElement.scrollWidth > window.innerWidth`):

| Largura | Antes das correções | Depois das correções |
|---|---|---|
| 360px | ok | ok |
| 390px | ok | ok |
| 768px | ok | ok |
| 1024px | ok | ok |
| 1440px | ok | ok |

Nenhuma das 5 larguras apresentou overflow horizontal, nem antes nem depois — o layout de base (grids, `max-w`, `overflow-x-auto` nos carrosséis) já estava bem construído. As correções abaixo vieram da leitura completa dos componentes e do checklist pedido, não da detecção automática de overflow.

## Problema encontrado → Correção feita

| Largura/contexto | Problema encontrado | Correção | Arquivo |
|---|---|---|---|
| Todas (lupa de código) | Alvo de toque do botão hamburguer era 32×32px, abaixo do mínimo de 44×44px | `h-8 w-8` → `h-11 w-11` (com `-mr-2` para compensar visualmente) | `components/Navbar.tsx` |
| Todas | Ícones de redes sociais em "Quem sou eu" eram links de 20×20px sem área extra de toque | `<a>` ganhou `flex h-11 w-11 items-center justify-center` | `components/WhoAmI.tsx` |
| Todas | Links de redes sociais no rodapé tinham apenas a altura do texto (~16px) como área clicável | Adicionado `flex min-h-11 items-center` | `components/Footer.tsx` |
| Todas | Link "Solicitar orçamento →" (Serviços) e "ou envie um e-mail" (CTA final) com área de toque baixa | Adicionado `min-h-11` | `components/Services.tsx`, `components/CTAFinal.tsx` |
| Mobile (toque) | `Spotlight` (brilho que segue o mouse) não verificava `pointer: coarse`; ficava tecnicamente ativo em telas de toque | Novo check `matchMedia("(pointer: coarse)")`; componente retorna `null` em telas de toque | `components/Spotlight.tsx` |
| Mobile (toque) | `EmbersBg` usava só a largura da tela (`<768px`) para decidir "modo leve", sem checar `pointer: coarse`; linhas conectando a constelação continuavam desenhando em touch | Detecção agora combina `width<768 OR pointer:coarse`; partículas reduzidas para 20 faíscas + 10 nós (total 30, como pedido); linhas de conexão entre os pontos agora são puladas inteiramente em `pointer: coarse` | `components/EmbersBg.tsx` |
| Todas | Balão do chat usava `max-w-[230px]` fixo em vez de relativo à largura do telefone | `max-w-[85%]` movido para o item flex correto (o wrapper da mensagem, não o balão em si — percentual em filho de item flex "shrink-to-fit" não resolve de forma confiável) | `components/ChatDemo.tsx` |
| Todas | Toast de notificação usava `fixed ... right-4 w-full max-w-xs` sem `left`: isso faz o `width:100%` resolver contra a viewport inteira (100vw), criando uma caixa fantasma que vaza ~16px para a esquerda da tela | Removido `w-full`; agora é `max-w-[calc(100vw-2rem)]` com `width:auto` (encolhe para o conteúdo, do jeito que já era visualmente, só que sem a largura fantasma) | `components/Toasts.tsx` |
| Mobile (notch/gesture bar) | Botão flutuante do WhatsApp ficava a `bottom-6` fixo, sem considerar a área segura do sistema (barra de gestos) | `bottom: calc(1.5rem + env(safe-area-inset-bottom))` | `components/WhatsAppButton.tsx` |
| 360px (defensivo) | Títulos principais usavam `vw` puro por breakpoint (`text-[13vw] sm:text-[9vw] lg:text-[6.2vw]`, etc.) — sem piso/teto, um aspect ratio incomum podia gerar fonte grande ou pequena demais | Convertidos para `clamp(min, vw, max)` em todos os H1/H2 principais (Hero, Quem sou eu, Sobre mim, Como funciona, Visão/Projetos, Automação, Antes×Depois, Serviços, FAQ, CTA final) | `components/Hero.tsx`, `WhoAmI.tsx`, `AboutManifesto.tsx`, `HowItWorks.tsx`, `Projects.tsx`, `ChatDemo.tsx`, `BeforeAfter.tsx`, `Services.tsx`, `FAQ.tsx`, `CTAFinal.tsx` |
| Desktop (consistência) | Alguns `vh` ficaram em componentes com scroll pinado (`100vh`/`80vh`/`66vh`), inconsistente com o resto do site que já usa `svh` | Trocados por `svh` equivalentes | `components/Services.tsx`, `components/Projects.tsx`, `components/ProjectCard.tsx` |

## Itens do checklist já corretos (confirmados na leitura de código, sem necessidade de alteração)

- **Seções pinadas desligadas <1024px**: `Services.tsx` e `Projects.tsx` já usam `useIsDesktop()` (`min-width: 1024px`) para desligar o scroll pinado e cair em cards empilhados com `<Reveal>` simples.
- **Projetos em carrossel com scroll-snap <1024px**: já implementado com `snap-x snap-mandatory` e cards `w-[85vw]` — exatamente a largura pedida.
- **Scroll da página travado com o menu mobile aberto**: `Navbar.tsx` já define `document.body.style.overflow = "hidden"` enquanto `menuOpen` é `true`.
- **Cursor customizado desligado em touch**: `CustomCursor.tsx` já checa `pointer: fine` e retorna `null` caso contrário.
- **`100svh`**: `Hero.tsx` já usava `min-h-[100svh]`; `Preloader.tsx` e o menu mobile usam `fixed inset-0` (não dependem de unidade de viewport).
- **FAQ**: a área clicável de cada pergunta é a linha inteira (`w-full py-5`), bem acima de 44px — não só o ícone "+".
- **Rolagem interna do chat**: já tinha `overflow-y-auto` + `scrollTo({behavior:"smooth"})` a cada nova mensagem.

## Atualização: imagens reais adicionadas

- **`next/image` com `sizes`**: a foto de "Quem sou eu" (`/images/kawan.jpg`) e os prints reais dos 3 projetos (`/images/projects/*.png`) foram adicionados usando `next/image` com `fill` + `sizes` adequado por breakpoint (`WhoAmI.tsx`, `ProjectCard.tsx`). Sem overflow nem CLS introduzido — os containers já tinham `aspect-ratio` fixo antes das imagens entrarem.

## Checagens finais

- `npx tsc --noEmit` — sem erros.
- `npm run build` — build de produção passando.
- Screenshots "depois" confirmam 0 overflow nas 5 larguras testadas.
