import { renderHook, act, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { ReactNode } from 'react'
import { FavoritesProvider } from './FavoritesContext'
import { useFavorites } from '../hooks/useFavorites'
import { userService } from '../services/userService'
import { createMockAuthState } from '../test/mocks/firebaseAuth'
import { createMockApiHotel } from '../test/mocks/hosterApi'
import { mapApiHotelToFrontend } from '../services/hotels'
import { toast } from 'sonner'

let mockAuth = createMockAuthState()

vi.mock('../hooks/useAuth', () => ({
  useAuth: () => mockAuth,
}))

vi.mock('../services/userService', () => ({
  userService: {
    getFavorites: vi.fn(),
    addFavorite: vi.fn(),
    removeFavorite: vi.fn(),
  },
}))

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}))

describe('FavoritesContext', () => {
  const hotel1 = mapApiHotelToFrontend(createMockApiHotel({ id: 'fav-h1', name: 'Hotel 1' }))
  const hotel2 = mapApiHotelToFrontend(createMockApiHotel({ id: 'fav-h2', name: 'Hotel 2' }))

  beforeEach(() => {
    vi.clearAllMocks()
    mockAuth = createMockAuthState()
    vi.mocked(userService.getFavorites).mockResolvedValue([hotel1])
    vi.mocked(userService.addFavorite).mockResolvedValue(undefined)
    vi.mocked(userService.removeFavorite).mockResolvedValue(undefined)
  })

  function wrapper({ children }: { children: ReactNode }) {
    return <FavoritesProvider>{children}</FavoritesProvider>
  }

  it('deve carregar favoritos do usuário autenticado e alternar adição/remoção', async () => {
    const { result } = renderHook(() => useFavorites(), { wrapper })

    await waitFor(() => {
      expect(result.current.favorites).toHaveLength(1)
    })
    expect(result.current.favoriteIds.has('fav-h1')).toBe(true)

    await act(async () => {
      await result.current.toggleFavorite(hotel2)
    })
    expect(userService.addFavorite).toHaveBeenCalledWith('fav-h2')
    expect(result.current.favoriteIds.has('fav-h2')).toBe(true)

    await act(async () => {
      await result.current.toggleFavorite(hotel1)
    })
    expect(userService.removeFavorite).toHaveBeenCalledWith('fav-h1')
    expect(result.current.favoriteIds.has('fav-h1')).toBe(false)
  })

  it('deve exibir toast de erro ao tentar favoritar sem estar logado', async () => {
    mockAuth = createMockAuthState({ user: null, isAuthenticated: false })

    const { result } = renderHook(() => useFavorites(), { wrapper })

    await act(async () => {
      await result.current.toggleFavorite(hotel1)
    })

    expect(toast.error).toHaveBeenCalledWith('Faça login para salvar suas acomodações favoritas.')
    expect(userService.addFavorite).not.toHaveBeenCalled()
  })
})
