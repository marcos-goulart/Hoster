# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [1.0.0] - 2026-12-08

### Adicionado
- **Plataforma Hoster (React + TypeScript + Vite + Styled Components):** busca avançada por destino, datas e hóspedes, listagem de destaques e promoções, detalhes de acomodação com galeria/lightbox e dúvidas diretas.
- **Autenticação & Favoritos:** integração com Firebase Auth (`AuthContext`, `RequireAuth`), perfil/sino de notificações responsivo na `NavBar` e gerenciamento de hotéis favoritos.
- **Fluxo de Pré-Reserva e Pagamento:** preenchimento automático de dados do hóspede autenticado, cálculo de diárias/taxas em `useReservation`, checkout via PIX ou Cartão de Crédito com validação Luhn e gestão de viagens em `MyBookings`.
- **Performance & UX:** scroll suave com Lenis sincronizado ao GSAP/ScrollTrigger, `ScrollManager` para reset/restauração de posição e animações de entrada com stagger.
- **Resiliência & Observabilidade:** `ErrorBoundary` global com fallback no padrão visual da Hoster e logger centralizado (`src/services/logger.ts`) conectado aos interceptors do Axios.
- **Qualidade, Testes & CI/CD:** cobertura com `@vitest/coverage-v8`, mocks padronizados em `src/test/mocks/`, suítes de testes unitários e de integração, GitHub Actions CI, Dependabot, `CONTRIBUTING.md` e `CHANGELOG.md`.
