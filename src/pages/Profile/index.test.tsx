import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ProfilePage } from './index'
import { AppThemeProvider } from '../../styles/themeProvider'
import { userService } from '../../services/userService'
import { createMockAuthState, createMockUser } from '../../test/mocks/firebaseAuth'
import { createMockBookingRecord } from '../../test/mocks/hosterApi'

const mockLogout = vi.fn().mockResolvedValue(undefined)
const mockNavigate = vi.fn()

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<Record<string, unknown>>('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

vi.mock('../../hooks/useAuth', () => ({
  useAuth: () =>
    createMockAuthState({
      user: {
        ...createMockUser(),
        providerData: [{ providerId: 'google.com' }],
      } as never,
      logout: mockLogout,
    }),
}))

vi.mock('../../hooks/useFavorites', () => ({
  useFavorites: () => ({
    favorites: [{ id: 'h-1' }, { id: 'h-2' }],
  }),
}))

vi.mock('../../services/userService', () => ({
  userService: {
    getMyBookings: vi.fn(),
  },
}))

describe('ProfilePage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(userService.getMyBookings).mockResolvedValue([createMockBookingRecord()])
  })

  it('deve exibir dados do usuário autenticado, contadores e permitir logout', async () => {
    const user = userEvent.setup()

    render(
      <AppThemeProvider>
        <MemoryRouter>
          <ProfilePage />
        </MemoryRouter>
      </AppThemeProvider>,
    )

    expect(screen.getByText('Minha Conta')).toBeInTheDocument()
    expect(screen.getAllByText('Ana Clara Silva').length).toBeGreaterThan(0)
    expect(screen.getAllByText('hospede@hoster.com.br').length).toBeGreaterThan(0)

    await waitFor(() => {
      expect(userService.getMyBookings).toHaveBeenCalled()
    })

    const logoutBtn = screen.getByRole('button', { name: /Sair da Conta/i })
    await user.click(logoutBtn)

    await waitFor(() => {
      expect(mockLogout).toHaveBeenCalled()
      expect(mockNavigate).toHaveBeenCalledWith('/', { replace: true })
    })
  })
})
