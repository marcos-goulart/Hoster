# Guia de Contribuição — Hoster Frontend

Obrigado por contribuir com o frontend da **Hoster** (`hotel-react-vite`)! Siga as práticas abaixo para manter consistência visual, qualidade estática e confiabilidade nos testes.

## Fluxo de Branches e Pull Requests

1. Crie uma branch a partir da `main` com prefixo semântico:
   - `feat/<nome>` para novas funcionalidades
   - `fix/<nome>` para correções de bugs
   - `perf/<nome>` para otimizações de performance e UX
   - `chore/<nome>` para manutenção, CI/CD, dependências e refatorações
   - `docs/<nome>` para documentação
2. Mantenha Pull Requests focados, descrevendo o contexto e anexando evidências visuais quando houver mudanças de UI.
3. Todo PR para `main` deve passar pela pipeline de CI (`lint`, `typecheck`, `npm audit`, `test:coverage` e `build`).

## Padrão de Commits (Conventional Commits)

Adotamos [Conventional Commits](https://www.conventionalcommits.org/):

```text
<tipo>(<escopo opcional>): <descrição curta no imperativo>
```

Exemplos:
- `feat(error-boundary): adicionar fallback global e logger estruturado`
- `test(payment): cobrir fluxo PIX e validação Luhn com mocks isolados`
- `chore(ci): configurar workflow de cobertura e dependabot`

## Padrão de Testes e Validação

- Utilize **Vitest** + **Testing Library** com mocks isolados em `src/test/mocks/` para simular `hoster-api` e Firebase Auth sem depender de backend ativo.
- Antes de enviar um PR, execute localmente:

```bash
npm run lint
npm run typecheck
npm run build
npm run test:coverage
```
