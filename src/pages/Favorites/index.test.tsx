import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { FavoritesPage } from './index'
import { AppThemeProvider } from '../../styles/themeProvider'
import { userService } from '../../services/userService'
import { createMockApiHotel } from '../../test/mocks/hosterApi'
import { mapApiHotelToFrontend } from '../../services/hotels'

vi.mock('../../hooks/useFavorites', () => ({
  useFavorites: () => ({
    favorites: [{ id: 'fav-1' }],
    favoriteIds: new Set(['fav-1']),
    toggleFavorite: vi.fn(),
  }),
}))

vi.mock('../../services/userService', () => ({
  userService: {
    getFavorites: vi.fn(),
  },
}))

describe('FavoritesPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  function renderPage() {
    return render(
      <AppThemeProvider>
        <MemoryRouter>
          <FavoritesPage />
        </MemoryRouter>
      </AppThemeProvider>,
    )
  }

  it('deve exibir skeleton screen enquanto carrega favoritos', () => {
    vi.mocked(userService.getFavorites).mockImplementationOnce(() => new Promise(() => {}))
    renderPage()

    expect(screen.getByTestId('favorites-skeleton')).toBeInTheDocument()
  })

  it('deve exibir estado vazio quando não houver hotéis favoritos', async () => {
    vi.mocked(userService.getFavorites).mockResolvedValueOnce([])
    renderPage()

    expect(await screen.findByText('Sua lista de favoritos está vazia')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Explorar Hotéis' })).toBeInTheDocument()
  })

  it('deve renderizar a lista de hotéis favoritos carregada da API', async () => {
    const hotel = mapApiHotelToFrontend(
      createMockApiHotel({ id: 'fav-1', name: 'Pousada Brisa do Mar' }),
    )
    vi.mocked(userService.getFavorites).mockResolvedValueOnce([hotel])
    renderPage()

    expect(await screen.findByText('Pousada Brisa do Mar')).toBeInTheDocument()
  })
})
