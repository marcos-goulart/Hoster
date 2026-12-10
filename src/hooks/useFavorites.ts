import { useContext, useState, useEffect, useMemo } from 'react'
import { userService } from '../services/userService'
import { logger } from '../services/logger'
import { useAuth } from './useAuth'
import { toast } from 'sonner'
import type { Hotel } from '../interfaces/Hotel'
import { FavoritesContext } from '../context/FavoritesContextInstance'

export function useFavorites() {
  const context = useContext(FavoritesContext)
  const { user } = useAuth()
  const [fallbackFavorites, setFallbackFavorites] = useState<Hotel[]>([])
  const [prevUid, setPrevUid] = useState<string | null>(user?.uid ?? null)
  const [fallbackLoading, setFallbackLoading] = useState(false)

  const currentUid = user?.uid ?? null
  if (!context && prevUid !== currentUid) {
    setPrevUid(currentUid)
    if (!currentUid) {
      setFallbackFavorites([])
    }
  }

  useEffect(() => {
    if (context || !user) return

    let active = true
    async function load() {
      setFallbackLoading(true)
      try {
        const data = await userService.getFavorites()
        if (active) setFallbackFavorites(data)
      } catch (error) {
        logger.error('Erro ao carregar favoritos', error, { scope: 'useFavorites' })
      } finally {
        if (active) setFallbackLoading(false)
      }
    }

    void load()
    return () => {
      active = false
    }
  }, [context, user])

  const fallbackFavoriteIds = useMemo(
    () => new Set(fallbackFavorites.map((fav) => fav.id)),
    [fallbackFavorites],
  )

  if (context) {
    return context
  }

  const toggleFavorite = async (hotel: Hotel) => {
    if (!user) {
      toast.error('Faça login para salvar suas acomodações favoritas.')
      return
    }

    const isFav = fallbackFavoriteIds.has(hotel.id)

    if (isFav) {
      setFallbackFavorites((prev) => prev.filter((fav) => fav.id !== hotel.id))
      try {
        await userService.removeFavorite(hotel.id)
        toast.success('Removido dos favoritos.')
      } catch {
        setFallbackFavorites((prev) => [...prev, hotel])
      }
    } else {
      setFallbackFavorites((prev) => [...prev, hotel])
      try {
        await userService.addFavorite(hotel.id)
        toast.success('Salvo em seus favoritos!')
      } catch {
        setFallbackFavorites((prev) => prev.filter((fav) => fav.id !== hotel.id))
      }
    }
  }

  return {
    favorites: fallbackFavorites,
    favoriteIds: fallbackFavoriteIds,
    loading: fallbackLoading,
    toggleFavorite,
  }
}
