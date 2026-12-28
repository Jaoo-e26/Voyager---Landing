# Voyager — Explore the Space

A space-themed landing page rebuilt from a design reference using **Next.js**, **TypeScript**, and **Tailwind CSS**. Every illustration — the astronaut, alien, ringed planet, UFO, telescope, and cratered moon — is a hand-coded, dependency-free SVG component, layered together to recreate a hand-drawn, black-and-white poster aesthetic, complete with ink-style stippled shading.

![Voyager landing page preview](./preview.png)

---

## Sumário / Table of Contents

- [English](#english)
- [Português](#português)

---

## English

### Features

- 🚀 **Fully custom SVG illustrations** — no icon libraries or stock art, every shape is hand-written, including stippled (dot-pattern) shading via SVG `clipPath`
- 🎨 **Faithful design replication** — layout, typography, and proportions matched against the original reference image
- 📱 **Fully responsive** — decorative illustrations gracefully collapse into a clean, distraction-free layout on mobile, with a fully functional animated hamburger menu
- ⚡ **Next.js App Router** — modern file-based routing, Server Components by default, and optimized font loading via `next/font/google`
- 🖋️ **Custom type system** — Anton (display), Space Mono (UI/nav), and Work Sans (body) loaded and themed through Tailwind CSS variables
- ✨ **Interactive details** — animated underline on nav hover, animated hamburger-to-close icon transition, smooth-scroll navigation
- 📬 **Newsletter signup (demo)** — email validation with inline errors, loading/success/error feedback states. The submission is simulated; a real backend is on the roadmap
- ♿ **Accessibility** — skip link, focus-visible styles, focus trap in the mobile menu, ARIA attributes, keyboard navigation (Escape to close menu)
- 🛡️ **Error boundary** — graceful fallback UI if a client component crashes
- 🧪 **Tested** — Vitest + Testing Library covering validation, data integrity, and form behavior
- 🪐 **Custom favicon** — matching spiral logomark, served via Next.js's `icon.svg` convention

### Tech Stack

- [Next.js](https://nextjs.org/) 16 (App Router)
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/) 5
- [Tailwind CSS](https://tailwindcss.com/) v4
- [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/)

### Getting Started

Clone the repository and install dependencies:

```bash
git clone https://github.com/Jaoo-e26/Voyager---Landing.git
cd Voyager---Landing
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the result.

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run test` | Run the test suite once |
| `npm run test:watch` | Run tests in watch mode |

### Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout — fonts, metadata, global shell, error boundary
│   ├── page.tsx            # Full page composition — hero, features, newsletter, footer
│   ├── globals.css         # Design tokens (colors, fonts) and Tailwind entry point
│   └── icon.svg            # Custom favicon
├── components/
│   ├── ErrorBoundary.tsx   # Client error boundary
│   ├── FeatureGrid.tsx     # Three-column feature grid
│   ├── Header.tsx          # Site header with navigation
│   ├── HeroScene.tsx       # Layered SVG illustration scene
│   ├── MobileNav.tsx       # Animated mobile menu (client component)
│   ├── NewsletterForm.tsx  # Newsletter signup with validation (client component)
│   └── icons/              # Hand-coded SVG illustrations
│       ├── Alien.tsx
│       ├── Astronaut.tsx
│       ├── CometIcon.tsx
│       ├── CraterMoon.tsx
│       ├── LogoMark.tsx
│       ├── OrbitIcon.tsx
│       ├── RingedPlanet.tsx
│       ├── Sparkle.tsx
│       ├── Telescope.tsx
│       └── Ufo.tsx
├── data/
│   ├── features.ts         # Feature grid content
│   └── navigation.ts       # Navigation links and anchors
└── lib/
    └── validation.ts       # Shared validation helpers
tests/
├── setup.ts                # Testing Library setup
├── features.test.ts
├── navigation.test.ts
├── NewsletterForm.test.tsx
└── validation.test.ts
```

### Sections

1. **Hero** — full illustrated scene with the mission headline, byline, CTA, and layered SVG artwork
2. **Why Voyager** — a dark, three-column feature grid highlighting the product's core value props
3. **Newsletter** — email signup with validation and visual feedback (demo submission)
4. **Footer** — logo, navigation, copyright, and back-to-top link

### Performance

- Fonts loaded via `next/font/google` with `display: swap`
- Heavy client components (newsletter form) lazy-loaded with `next/dynamic`
- All illustrations are inline SVGs — no image requests
- Smooth scroll handled via CSS `scroll-behavior`

### Accessibility

- Skip-to-main-content link
- Focus-visible outlines on all interactive elements
- ARIA labels and roles on navigation, dialog, and form
- Focus trap keeps keyboard navigation inside the mobile menu while open
- Keyboard support (Escape to close mobile menu)
- `aria-live` region for form status announcements

### Roadmap

- [ ] Additional page sections (e.g. testimonials, pricing)
- [ ] Stippled shading on remaining illustrations (planet, moon)
- [ ] Swap illustrations for original source assets, if available
- [ ] Real newsletter backend integration (replace the demo submission)

### License

This project is for portfolio and learning purposes.

---

## Português

### Funcionalidades

- 🚀 **Ilustrações SVG totalmente personalizadas** — sem bibliotecas de ícones ou arte pronta, cada forma é escrita à mão, incluindo sombreamento pontilhado (dot-pattern) via `clipPath` do SVG
- 🎨 **Replicação fiel do design** — layout, tipografia e proporções ajustados à imagem de referência original
- 📱 **Totalmente responsivo** — ilustrações decorativas colapsam graciosamente em um layout limpo e sem distrações no mobile, com menu hambúrguer animado e funcional
- ⚡ **Next.js App Router** — roteamento moderno baseado em arquivos, Server Components por padrão e carregamento otimizado de fontes via `next/font/google`
- 🖋️ **Sistema de tipos personalizado** — Anton (display), Space Mono (UI/nav) e Work Sans (body) carregadas e tematizadas via variáveis do Tailwind CSS
- ✨ **Detalhes interativos** — sublinhado animado ao passar o mouse na nav, transição animada do ícone hambúrguer para fechar, navegação com scroll suave
- 📬 **Cadastro de newsletter (demo)** — validação de email com erros inline, estados de feedback de carregamento/sucesso/erro. O envio é simulado; um backend real está no roadmap
- ♿ **Acessibilidade** — link de pular para o conteúdo principal, estilos focus-visible, armadilha de foco no menu mobile, atributos ARIA, navegação por teclado (Escape para fechar o menu)
- 🛡️ **Error boundary** — interface de fallback elegante caso um componente client falhe
- 🧪 **Testado** — Vitest + Testing Library cobrindo validação, integridade de dados e comportamento do formulário
- 🪐 **Favicon personalizado** — logomarca em espiral correspondente, servida via convenção `icon.svg` do Next.js

### Stack Tecnológica

- [Next.js](https://nextjs.org/) 16 (App Router)
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/) 5
- [Tailwind CSS](https://tailwindcss.com/) v4
- [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/)

### Como Começar

Clone o repositório e instale as dependências:

```bash
git clone https://github.com/Jaoo-e26/Voyager---Landing.git
cd Voyager---Landing
npm install
```

Execute o servidor de desenvolvimento:

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) para ver o resultado.

### Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Build para produção |
| `npm run start` | Inicia o servidor de produção |
| `npm run lint` | Executa o ESLint |
| `npm run test` | Executa a suíte de testes uma vez |
| `npm run test:watch` | Executa os testes em modo watch |

### Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx          # Layout raiz — fontes, metadata, shell global, error boundary
│   ├── page.tsx            # Composição da página — hero, features, newsletter, footer
│   ├── globals.css         # Tokens de design (cores, fontes) e ponto de entrada do Tailwind
│   └── icon.svg            # Favicon personalizado
├── components/
│   ├── ErrorBoundary.tsx   # Error boundary client
│   ├── FeatureGrid.tsx     # Grid de features de três colunas
│   ├── Header.tsx          # Cabeçalho do site com navegação
│   ├── HeroScene.tsx       # Cena de ilustrações SVG em camadas
│   ├── MobileNav.tsx       # Menu mobile animado (componente client)
│   ├── NewsletterForm.tsx  # Cadastro de newsletter com validação (componente client)
│   └── icons/              # Ilustrações SVG escritas à mão
│       ├── Alien.tsx
│       ├── Astronaut.tsx
│       ├── CometIcon.tsx
│       ├── CraterMoon.tsx
│       ├── LogoMark.tsx
│       ├── OrbitIcon.tsx
│       ├── RingedPlanet.tsx
│       ├── Sparkle.tsx
│       ├── Telescope.tsx
│       └── Ufo.tsx
├── data/
│   ├── features.ts         # Conteúdo do grid de features
│   └── navigation.ts       # Links e âncoras de navegação
└── lib/
    └── validation.ts       # Helpers de validação compartilhados
tests/
├── setup.ts                # Configuração do Testing Library
├── features.test.ts
├── navigation.test.ts
├── NewsletterForm.test.tsx
└── validation.test.ts
```

### Seções

1. **Hero** — cena ilustrada completa com headline da missão, assinatura, CTA e artwork SVG em camadas
2. **Why Voyager** — grid de features de três colunas em fundo escuro destacando as propostas de valor
3. **Newsletter** — cadastro de email com validação e feedback visual (envio demo)
4. **Footer** — logo, navegação, copyright e link de voltar ao topo

### Desempenho

- Fontes carregadas via `next/font/google` com `display: swap`
- Componentes client pesados (formulário de newsletter) carregados sob demanda com `next/dynamic`
- Todas as ilustrações são SVGs inline — sem requisições de imagem
- Scroll suave tratado via CSS `scroll-behavior`

### Acessibilidade

- Link de pular para o conteúdo principal
- Contornos focus-visible em todos os elementos interativos
- Labels e roles ARIA na navegação, dialog e formulário
- Armadilha de foco mantém a navegação por teclado dentro do menu mobile enquanto aberto
- Suporte a teclado (Escape para fechar o menu mobile)
- Região `aria-live` para anúncios de status do formulário

### Roadmap

- [ ] Seções adicionais (ex: depoimentos, preços)
- [ ] Sombreamento pontilhado nas ilustrações restantes (planeta, lua)
- [ ] Substituir ilustrações por assets de origem, se disponíveis
- [ ] Integração real com backend de newsletter (substituir o envio demo)

### Licença

Este projeto é para fins de portfólio e aprendizado.