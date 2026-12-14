import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { AdminRoute } from './index'
import { createMockAuthState, createMockUser } from '../../test/mocks/firebaseAuth'
import { toast } from 'sonner'

let mockAuth = createMockAuthState()

vi.mock('../../hooks/useAuth', () => ({
  useAuth: () => mockAuth,
}))

vi.mock('sonner', () => ({
  toast: {
    error: vi.fn(),
  },
}))

describe('AdminRoute', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  function renderWithRoutes() {
    return render(
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route path="/" element={<div>Página Inicial</div>} />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <div>Conteúdo Admin</div>
              </AdminRoute>
            }
          />
        </Routes>
      </MemoryRouter>,
    )
  }

  it('deve redirecionar usuário não autenticado para /', () => {
    mockAuth = createMockAuthState({ user: null, role: null, isLogged: false })
    renderWithRoutes()

    expect(screen.getByText('Página Inicial')).toBeInTheDocument()
    expect(screen.queryByText('Conteúdo Admin')).not.toBeInTheDocument()
    expect(toast.error).toHaveBeenCalledWith('Acesso restrito a administradores.')
  })

  it('deve bloquear usuário GUEST e redirecionar para /', () => {
    mockAuth = createMockAuthState({
      user: createMockUser({ role: 'GUEST' }),
      role: 'GUEST',
    })
    renderWithRoutes()

    expect(screen.getByText('Página Inicial')).toBeInTheDocument()
    expect(screen.queryByText('Conteúdo Admin')).not.toBeInTheDocument()
  })

  it('deve liberar acesso quando usuário possuir role ADMIN', () => {
    mockAuth = createMockAuthState({
      user: createMockUser({ role: 'ADMIN' }),
      role: 'ADMIN',
      isAdmin: true,
    })
    renderWithRoutes()

    expect(screen.getByText('Conteúdo Admin')).toBeInTheDocument()
    expect(toast.error).not.toHaveBeenCalled()
  })
})
