<div align="center">

# 🏨 Hoster — Frontend Web Application

[![Português](https://img.shields.io/badge/Idioma-Portugu%C3%AAs-2ea44f?style=for-the-badge&logo=brazil)](./README.md)
[![English](https://img.shields.io/badge/Language-English-0969da?style=for-the-badge&logo=united-states)](./README.en.md)

<br />

[![Production](https://img.shields.io/badge/Production-Cloudflare%20Pages-F38020?style=flat-square&logo=cloudflarepages&logoColor=white)](https://hoster-7tv.pages.dev/)
[![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-7.3.1-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Styled Components](https://img.shields.io/badge/Styled%20Components-6.3.9-DB7093?style=flat-square&logo=styledcomponents&logoColor=white)](https://styled-components.com)
[![React Router](https://img.shields.io/badge/React%20Router-7.13.0-CA4245?style=flat-square&logo=reactrouter&logoColor=white)](https://reactrouter.com)
[![Firebase](https://img.shields.io/badge/Firebase-12.19.0%20Auth-FFCA28?style=flat-square&logo=firebase&logoColor=black)](https://firebase.google.com)
[![Vitest](https://img.shields.io/badge/Tests-Vitest%20%2B%20RTL-6E9F18?style=flat-square&logo=vitest&logoColor=white)](https://vitest.dev)

<p align="center">
  <strong>Aplicação web SPA moderna e responsiva para descoberta, busca avançada, reserva e gestão completa de hospedagens na plataforma Hoster.</strong>
</p>

<p align="center">
  🌐 <a href="https://hoster-7tv.pages.dev/"><strong>Acessar Aplicação em Produção</strong></a> &nbsp;|&nbsp;
  ⚙️ <a href="https://github.com/marcos-goulart/hoster-api"><strong>Repositório Backend (hoster-api)</strong></a>
</p>

---

</div>

## 📌 Visão Geral

O **Hoster Frontend** (`hotel-react-vite`) é a interface web da plataforma de hotelaria **Hoster**, projetada com foco em performance, experiência visual imersiva e confiabilidade transacional.

Hospedada em produção na **Cloudflare Pages** ([`https://hoster-7tv.pages.dev/`](https://hoster-7tv.pages.dev/)) com regra de fallback SPA configurada via `public/_redirects`, a aplicação consome de forma desacoplada a API REST [**`hoster-api`**](https://github.com/marcos-goulart/hoster-api) (hospedada no Render via `VITE_API_URL`) e gerencia a identidade dos usuários através do **Firebase Authentication**.

Principais pilares da aplicação:

- **Busca e Disponibilidade em Tempo Real**: motor de pesquisa com autocomplete de destinos, calendário duplo interativo, datas flexíveis e filtros dinâmicos sincronizados com a API.
- **Autenticação Híbrida e Segura**: suporte a login social via Google OAuth e cadastro/login por E-mail e Senha com verificação obrigatória e injeção automática de Bearer JWT nas requisições.
- **Ciclo Completo de Reserva**: seleção de quartos com cálculo em tempo real, pré-reserva, checkout via PIX ou Cartão de Crédito, gestão de "Minhas Viagens", cancelamento e emissão de voucher.
- **Central de Notificações & UX Resiliente**: sino interativo na Navbar para notificações individuais e globais, animações com GSAP/ScrollTrigger + Lenis e proteção contra spam de toasts em falhas de rede.

---

## 🏛️ Arquitetura Frontend e Fluxo de Dados

A aplicação segue uma arquitetura modular baseada em **Componentes de UI + Custom Hooks + Camada de Serviços HTTP**, garantindo desacoplamento entre renderização, regras de estado e chamadas de API.

```mermaid
flowchart TD
    User["👤 Usuário / Browser\n(Cloudflare Pages + public/_redirects SPA)"] --> Router["🧭 React Router DOM v7\n(Públicas & ProtectedRoute)"]

    subgraph UI_Layer ["Camada de Apresentação & UX"]
        Pages["📄 Pages\n(Main, SearchResult, Reservation, PaymentPage, MyBookings, Favorites, Profile)"]
        Components["🧩 Components + Styled Components\n(NavBar, NotificationBell, SearchForm, BookingDetailsModal)"]
        Motion["✨ GSAP + ScrollTrigger + Lenis\n(Animações & Smooth Scroll)"]
        Toast["🔔 Sonner Toaster\n(Feedback & Deduplicação)"]
    end

    Router --> Pages --> Components
    Pages --> Motion
    Components --> Toast

    subgraph State_Layer ["Camada de Estado, Contexto e Validação"]
        AuthCtx["🔐 AuthContext\n(Firebase Google / Email Auth)"]
        Hooks["🪝 Custom Hooks\n(useNotifications, useHotelSearch, useReservation, usePaymentForm)"]
        Forms["📝 React Hook Form + Zod\n(Validação de Schemas)"]
    end

    Pages --> AuthCtx
    Pages --> Hooks
    Components --> Forms

    subgraph Integration_Layer ["Camada de Integração & Serviços"]
        ApiClient["🌐 Axios Client (api.ts)\n• Request Interceptor: Bearer Firebase JWT\n• Response Interceptor: Erros HTTP + Cooldown 4s"]
        FirebaseSDK["🔥 Firebase Web SDK\n(Sessão & ID Token)"]
    end

    AuthCtx <--> FirebaseSDK
    Hooks --> ApiClient
    ApiClient -->|"HTTPS / JSON"| Backend["⚙️ Hoster API (Render)\nhoster-api"]
```

---

## 🚀 Funcionalidades Implementadas

### 1. Vitrine, Busca Avançada e Filtros Dinâmicos

- **Vitrine & Carrosséis (`MainPage`, `Highlights`, `Promotions`, `Differentials`)**: exibição de acomodações em destaque e promoções, além de listagem dedicada por categoria (`/hoteis/:category`).
- **Formulário de Busca (`SearchForm` + `useSearchForm`)**:
  - Autocomplete inteligente de destinos via `/api/searchSuggestions`.
  - **Calendário Duplo (`CalendarPicker`)**: seleção de intervalo de datas com ajustes rápidos (`Datas exatas`, `± 1 dia`, `± 2 dias`, `± 3 dias`, `± 7 dias`) e aba de **Datas Flexíveis** (duração da estadia, fim de semana e múltiplos meses).
  - Seletor interativo de adultos, crianças e quartos (`TravelersPicker`).
- **Resultados e Filtros (`SearchResultPage` + `FilterComponent`)**: filtragem por faixa de preço e comodidades (Wi-Fi, Piscina, Café da Manhã, Estacionamento, etc.), respeitando a disponibilidade real retornada pela API.

### 2. Detalhes do Hotel, Simulação e Pré-Reserva

- **Página da Acomodação (`ReservationPage` + `useReservation`)**:
  - Galeria fotográfica interativa com modal **Lightbox** (`HotelGallery` + `ImageLightboxModal`).
  - Seleção de quartos (`RoomSelector`) com recálculo instantâneo de diárias, taxa de serviço e valor total.
  - Mapa de localização (`LocationMap`), comodidades (`AmenitiesList`), avaliações (`HotelReviews`), seção de Perguntas & Respostas (`HotelQASection`) e botão de favoritos (`useFavorites`).
  - Formulário do hóspede principal (`CheckoutStickyCard` + `useCheckoutForm`) com máscaras de CPF e telefone para criação da pré-reserva (`PENDING_PAYMENT`).

### 3. Autenticação Híbrida & Proteção de Rotas

- **Firebase Auth (`AuthContext` + `AuthModal`)**:
  - **Google OAuth** (`signInWithPopup`).
  - **E-mail e Senha** (`LoginForm` / `RegisterForm`) validados com **React Hook Form + Zod** (`src/schemas/authSchemas.ts`), exigindo verificação de e-mail (`sendEmailVerification`) antes de liberar rotas privadas.
- **Guarda de Rotas (`ProtectedRoute`)**:
  - Preserva o contexto em `/pre-reserva/:hotelId` e `/pagamento/:bookingId` (`keepOnPage={true}`), abrindo o modal de autenticação sobre a página sem perda dos dados preenchidos.
  - Redireciona acessos não autenticados em `/perfil`, `/minhas-viagens` e `/favoritos`.

### 4. Checkout, "Minhas Viagens" e Voucher

- **Checkout (`PaymentPage` + `usePaymentForm`)**:
  - **Reconstrução por `:bookingId`**: busca os dados reais da reserva via `GET /api/bookings/:id` (sem fallbacks mockados), exibindo skeleton durante o carregamento e redirecionando reservas já pagas/canceladas para `/minhas-viagens`.
  - **Lembrete Inteligente ao Abandonar Checkout**: dispara `POST /api/bookings/:id/payment-reminder` apenas se o usuário sair da tela sem concluir o pagamento — tanto via navegação SPA (cleanup + atualização imediata do sininho) quanto ao fechar a aba/navegador (`pagehide` com `fetch(..., { keepalive: true })`), sem duplicidade.
  - **PIX (`PixPaymentSection`)**: QR Code, código copia-e-cola e contador regressivo de expiração.
  - **Cartão de Crédito (`CreditCardForm`)**: formulário validado com opções de parcelamento em até 12x.
  - Confirmação de pagamento (`PATCH /api/bookings/:id/confirm`) com modal de sucesso (`PaymentSuccessModal`).
- **Minhas Viagens (`MyBookingsPage`)**:
  - Filtros por status (`Todas`, `Confirmadas`, `Pendentes`, `Concluídas`, `Canceladas`) em abas no desktop e dropdown responsivo no mobile.
  - **Expiração de Pagamento (TTL de 2h)**: aviso com tempo restante para reservas `PENDING_PAYMENT` e redirecionamento para pagamento.
  - **Cancelamento (24h)**: verificação de antecedência mínima com modal de confirmação (`PATCH /api/bookings/:id/cancel`).
  - **Voucher Digital (`BookingDetailsModal`)**: detalhes completos da estadia, scroll lock no documento compatível com Lenis, barra de progresso de leitura e impressão de voucher.

### 5. Central de Notificações na Navbar

- **Sino Interativo (`NotificationBell` + `useNotifications`)**:
  - Alterna entre ícone oco (`FaRegBell`) quando fechado e preenchido (`FaBell`) ao abrir o popover, exibindo badge com contagem de não lidas (limitado a `9+`) e texto completo sem truncamento por reticências.
  - Suporte a notificações individuais e globais (broadcast), com revalidação automática no foco da janela, troca de rota e eventos internos (`hoster:notifications-refresh`), além de **optimistic updates** com rollback.
  - Ações de marcar como lida (individual e em lote), excluir (individual e em lote), ícones contextuais por evento, tempo relativo em PT-BR (`formatRelativeTime`) e redirecionamento via `actionUrl`.

### 6. Experiência Visual, Carregamento Inicial e Resiliência HTTP

- **Preloader Inicial Contínuo (`index.html` + `App.tsx`)**: `#initial-loader` em HTML/CSS puro renderizado no milissegundo 0 (fundo `#f9f8f6`, estilos isolados contra sobrescritas de `GlobalStyle`), com _fade-out_ suave após a verificação inicial da sessão Firebase, eliminando tela em branco e duplicação de loaders.
- **Estilização & Animações**: tema centralizado em **Styled Components**, animações com **GSAP + ScrollTrigger** (`useHomeAnimations`), rolagem suave com **Lenis** (`useSmoothScroll`), scrollbar customizada e `PageLoadingOverlay` para navegações internas explícitas.
- **Resiliência de Rede (`src/services/api.ts`)**: interceptor Axios que injeta automaticamente o Firebase ID Token e deduplica erros de conexão (`ERR_NETWORK` / `ECONNABORTED` / `!error.response`) usando um ID fixo no Sonner (`server-connection-error`) com cooldown de `4000ms`, evitando rajadas de toasts duplicados.

---

## 🛠️ Stack Tecnológica & Decisões de Engenharia

| Categoria               | Tecnologia (Versão)                                                                                         | Papel e Decisão Arquitetural                                                                                 |
| :---------------------- | :---------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------- |
| **Core & Build**        | React `^19.2.0`, TypeScript `~5.9.3`, Vite `^7.3.1`                                                         | Tipagem estrita (`tsc -b`), HMR instantâneo e bundle otimizado para SPA estática.                            |
| **Roteamento & Deploy** | React Router DOM `^7.13.0`, Cloudflare Pages (`public/_redirects`)                                          | Rotas públicas e protegidas; fallback `/* /index.html 200` garante refresh direto em qualquer rota na borda. |
| **Estilização**         | Styled Components `^6.3.9`, `styled-normalize` `^8.1.1`                                                     | CSS-in-JS escopado com `ThemeProvider` e tokens centralizados em `src/styles/theme.ts`.                      |
| **Auth & HTTP**         | Firebase `^12.19.0`, Axios `^1.20.0`                                                                        | Sessão gerenciada pelo Firebase Web SDK; interceptors no Axios injetam `Bearer <token>` e centralizam erros. |
| **Formulários**         | React Hook Form `^7.87.0`, Zod `^4.6.2`, `@hookform/resolvers`                                              | Validação declarativa de login, cadastro e checkout com zero re-renders desnecessários.                      |
| **Animações & UI**      | GSAP `^3.15.0`, `@gsap/react`, Lenis `^1.3.26`, Sonner `^2.0.8`, React Icons `^5.5.0`                       | Scroll suave desacoplado, animações controladas via `gsap.context()` e toasts com deduplicação.              |
| **Testes & Qualidade**  | Vitest `^4.1.11`, Testing Library (`@testing-library/react` `^16.3.2`), ESLint `^9.39.1`, Prettier `^3.9.6` | Testes de unidade/componente em `jsdom` + pipeline rígido de `typecheck` e `lint --max-warnings 0`.          |

---

## 🧪 Qualidade & Testes Automatizados

O projeto conta com suíte de testes unitários e de componentes configurada em [`vite.config.ts`](vite.config.ts) (`environment: 'jsdom'`, `setupFiles: './src/test/setup.ts'`), utilizando **Vitest** e **React Testing Library**.

```bash
# Executar verificação de tipos TypeScript
npm run typecheck

# Executar ESLint (zero tolerância a warnings)
npm run lint

# Executar suíte de testes em modo watch
npm run test

# Executar toda a suíte uma única vez (CI / pré-PR)
npm run test:run
```

### Cobertura da Suíte (12 arquivos / 69 testes)

- **Navegação & Menus**: `NavBar`, `NotificationBell` (badge, popover, marcação de leitura, exclusão, alternância ícone oco/preenchido) e `UserDropdownMenu`.
- **Busca & Filtros**: `SearchForm` (campos, submissão e datas na URL), `FilterComponent` e `SearchResult` (filtros combinados e faixa de preço).
- **Jornadas Críticas**: `Login`, `HotelCard`, `Reservation` (skeleton, recálculo, favoritos, lightbox, pré-reserva), `PaymentPage` (reconstrução real por `:bookingId`, redirecionamento de reservas pagas, lembrete no unmount e `pagehide` com `keepalive`) e `MyBookings` (filtros, TTL 2h, modal de voucher com scroll lock, cancelamento).
- **Camada HTTP**: `src/services/api.test.ts` (injeção de token, deduplicação e cooldown de erros de rede).

> **Sobre CI/CD:** O pipeline automatizado de testes no GitHub Actions encontra-se no repositório da API ([`hoster-api`](https://github.com/marcos-goulart/hoster-api)), enquanto o frontend realiza build estático e preview compatível com Cloudflare Pages (`npm run preview:pages`).

---

## 📁 Estrutura de Pastas

Árvore dos diretórios e arquivos versionados no Git do repositório:

```text
hotel-react-vite/
├── public/
│   ├── _redirects              # Regra de fallback SPA para Cloudflare Pages (/* /index.html 200)
│   └── favicon.ico
├── src/
│   ├── components/             # Componentes reutilizáveis (NavBar, Banner, BookingDetailsModal, etc.)
│   ├── constants/              # Constantes e mapeamentos de serviços
│   ├── context/                # Provedores globais (AuthContext, PageLoadingProvider)
│   ├── hooks/                  # Hooks customizados (useAuth, useNotifications, useReservation, etc.)
│   ├── img/                    # Assets de imagem (banners, hotéis, quartos, utilidades)
│   ├── interfaces/             # Contratos TypeScript (Hotel, Reservation, Review, FilterState, etc.)
│   ├── mocks/                  # Dados de fallback locais
│   ├── pages/                  # Páginas roteadas (Main, SearchResult, Reservation, PaymentPage, MyBookings, etc.)
│   ├── schemas/                # Schemas de validação Zod (authSchemas.ts)
│   ├── services/               # Cliente Axios (api.ts), Firebase (firebase.ts) e serviços REST
│   ├── styles/                 # Tema global, tipagem styled.d.ts e GlobalStyle
│   ├── test/                   # Setup global do Vitest + @testing-library/jest-dom
│   ├── types/                  # Tipagens compartilhadas (notification.ts)
│   ├── utils/                  # Funções puras (datas, máscaras, checkout, pagamento, URLs)
│   ├── App.tsx                 # Raiz da aplicação (Router, Providers, Toaster, GlobalStyle)
│   ├── main.tsx                # Bootstrap React
│   └── routes.tsx              # Definição das rotas públicas e protegidas
├── .editorconfig
├── .env.example                # Modelo de variáveis de ambiente
├── .prettierignore
├── .prettierrc.json
├── db.json                     # Base mock opcional para json-server
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts              # Configuração do Vite e Vitest
```

---

## ⚙️ Como Rodar Localmente & Variáveis de Ambiente

### Pré-requisitos

- **Node.js** `v20.x` LTS ou superior e **npm**
- Instância da [**`hoster-api`**](https://github.com/marcos-goulart/hoster-api) acessível (localmente em `http://localhost:3001/api` ou via URL do Render)
- Projeto configurado no **Firebase Authentication** (Google OAuth e E-mail/Senha habilitados)

### 1. Clonar o Repositório e Instalar Dependências

```bash
git clone https://github.com/marcos-goulart/Hoster.git
cd Hoster
npm install
```

### 2. Configurar Variáveis de Ambiente (`.env.local`)

Crie o arquivo `.env.local` na raiz do projeto utilizando como base o `.env.example`:

```bash
cp .env.example .env.local
```

Configure as variáveis do Firebase (`.env.example`) e a URL da API consumida pelo Axios (`src/services/api.ts`):

```ini
# URL da Hoster API (fallback padrão em dev: http://localhost:3001/api)
VITE_API_URL="//localhost:3001/api"

# Configurações do Firebase Authentication (presentes no .env.example)
VITE_FIREBASE_API_KEY=sua_api_key_aqui
VITE_FIREBASE_AUTH_DOMAIN=seu_projeto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=seu_project_id
VITE_FIREBASE_STORAGE_BUCKET=seu_projeto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=seu_messaging_sender_id
VITE_FIREBASE_APP_ID=seu_app_id
```

### 3. Executar a Aplicação

```bash
# Desenvolvimento (http://localhost:5173)
npm run dev

# Build de produção (TypeScript + Vite)
npm run build

# Pré-visualizar build de produção localmente
npm run preview

# Simular deploy no Cloudflare Pages localmente
npm run preview:pages
```

---

## 📜 Licença e Créditos

Este projeto foi idealizado e desenvolvido por:

**Marcos Vinicius de Souza Goulart**  
_Desenvolvedor Full Stack & Engenheiro de Software_
