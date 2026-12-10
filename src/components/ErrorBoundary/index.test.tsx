import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { ErrorBoundary } from './index'

function BombComponent(): null {
  throw new Error('Falha simulada de renderização')
}

describe('ErrorBoundary', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('deve renderizar os filhos normalmente quando não há erro', () => {
    render(
      <ErrorBoundary>
        <div>Conteúdo seguro</div>
      </ErrorBoundary>,
    )

    expect(screen.getByText('Conteúdo seguro')).toBeInTheDocument()
  })

  it('deve capturar erro de renderização e exibir tela amigável com botões de ação', () => {
    render(
      <ErrorBoundary>
        <BombComponent />
      </ErrorBoundary>,
    )

    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getByText('Ops! Tivemos um imprevisto')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Recarregar página' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Voltar para a Home' })).toBeInTheDocument()
  })
})
