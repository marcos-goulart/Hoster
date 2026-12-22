# Changelog

Todas as mudanças notáveis deste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/)
e este projeto adota o [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [1.1.0] - 2026-12-21

### Adicionado
- **Painel Administrativo (`/admin/*`)**: área isolada com `React.lazy` e guarda `AdminRoute`, contendo:
  - **Dashboard Executivo** com KPIs em tempo real, gráfico comparativo e exportação de relatórios em `.CSV` e `.XLSX`.
  - **Central de Transmissão (Broadcast)** com preview em tempo real no sino do hóspede.
  - **Configurações do Sistema (`SystemConfig`)** para edição dinâmica de TTL de pagamento, prazo de cancelamento e taxa de serviço.
  - **Auditoria Operacional** com busca unificada, alteração de `role` de usuários (com proteção contra auto-rebaixamento) e cancelamento manual de reservas com motivo opcional.
- **Modo Escuro do `/admin`**: alternador de tema Claro/Escuro exclusivo do painel administrativo com paleta café escura e persistência em `localStorage` (`hoster_admin_theme`).
- **Acessibilidade (WCAG 2.1 AA)**:
  - Componente `<SkipLink />` ("Pular para o conteúdo principal") e contorno global `:focus-visible`.
  - Landmarks semânticos (`<main id="main-content">`, `<nav aria-label="...">`), atributos ARIA (`aria-expanded`, `aria-controls`, `role="dialog"`) e fechamento via `Escape` em modais/dropdowns.
  - Menu flutuante `<AccessibilityMenu />` com escala de fonte (`87.5%` a `125%`), Alto Contraste, Destacar Links, Reduzir Animações, região `aria-live="polite"` e persistência em `localStorage` (`hoster_a11y_prefs`).
- **Testes Unitários**: cobertura para `AdminLayout`, ações de `Audit` e `AccessibilityMenu` (97 testes em 27 suítes).

### Corrigido
- **Alinhamento do Dashboard**: ajuste responsivo no header do Dashboard Executivo para manter os botões `Exportar .CSV` e `Exportar .XLSX` alinhados à direita em telas largas.

## [1.0.0] - 2026-12

### Adicionado
- **Plataforma Pública de Reservas**: built with React, TypeScript, Vite, Styled Components, React Hook Form + Zod e Firebase Authentication (OAuth Google e E-mail/Senha).
- **Fluxos Principais**: busca dinâmica com calendário/filtros, página de detalhes do hotel (galeria com Lightbox/swipe, Q&A, mapa), pré-reserva, pagamento (PIX e Cartão com Luhn), minhas viagens (voucher e cancelamento) e favoritos.
- **Central de Notificações**: sino na Navbar com badge de não lidas, popover responsivo, exclusão individual/em lote e deduplicação de erros de rede.
- **Performance & UX**: code splitting por rotas, Lenis Scroll + GSAP sincronizados, React Error Boundary global e deploy na Cloudflare Pages.
- **CI/CD & Governança**: pipeline GitHub Actions (`lint`, `typecheck`, `audit`, `test:run`, `build`), logger centralizado, Dependabot semanal e documentação bilíngue (`README.md` / `README.en.md`).
