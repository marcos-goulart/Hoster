import { createContext } from 'react'
import type { Hotel } from '../interfaces/Hotel'

export interface FavoritesContextValue {
  favorites: Hotel[]
  favoriteIds: Set<string>
  loading: boolean
  toggleFavorite: (hotel: Hotel) => Promise<void>
}

export const FavoritesContext = createContext<FavoritesContextValue | null>(null)
