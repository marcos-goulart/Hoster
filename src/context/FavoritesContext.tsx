import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { toast } from 'sonner'
import type { Hotel } from '../interfaces/Hotel'
import { userService } from '../services/userService'
import { logger } from '../services/logger'
import { useAuth } from '../hooks/useAuth'
import { FavoritesContext } from './FavoritesContextInstance'

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [favorites, setFavorites] = useState<Hotel[]>([])
  const [prevUid, setPrevUid] = useState<string | null>(user?.uid ?? null)
  const [loading, setLoading] = useState(false)
  const inFlightRef = useRef<Promise<Hotel[]> | null>(null)
  const loadedForUidRef = useRef<string | null>(null)

  const currentUid = user?.uid ?? null
  if (prevUid !== currentUid) {
    setPrevUid(currentUid)
    if (!currentUid) {
      setFavorites([])
    }
  }

  useEffect(() => {
    if (!user) {
      loadedForUidRef.current = null
      inFlightRef.current = null
      return
    }

    if (loadedForUidRef.current === user.uid) {
      return
    }

    let isMounted = true

    async function loadFavorites() {
      setLoading(true)
      try {
        if (!inFlightRef.current) {
          inFlightRef.current = userService.getFavorites()
        }
        const data = await inFlightRef.current
        if (isMounted) {
          setFavorites(data)
          loadedForUidRef.current = user!.uid
        }
      } catch (error) {
        logger.error('Erro ao carregar favoritos', error, { scope: 'FavoritesContext' })
      } finally {
        inFlightRef.current = null
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    void loadFavorites()

    return () => {
      isMounted = false
    }
  }, [user])

  const favoriteIds = useMemo(() => new Set(favorites.map((fav) => fav.id)), [favorites])

  const toggleFavorite = useCallback(
    async (hotel: Hotel) => {
      if (!user) {
        toast.error('Faça login para salvar suas acomodações favoritas.')
        return
      }

      const isFav = favoriteIds.has(hotel.id)

      if (isFav) {
        setFavorites((prev) => prev.filter((fav) => fav.id !== hotel.id))
        try {
          await userService.removeFavorite(hotel.id)
          toast.success('Removido dos favoritos.')
        } catch {
          setFavorites((prev) => [...prev, hotel])
        }
      } else {
        setFavorites((prev) => [...prev, hotel])
        try {
          await userService.addFavorite(hotel.id)
          toast.success('Salvo em seus favoritos!')
        } catch {
          setFavorites((prev) => prev.filter((fav) => fav.id !== hotel.id))
        }
      }
    },
    [favoriteIds, user],
  )

  const value = useMemo(
    () => ({ favorites, favoriteIds, loading, toggleFavorite }),
    [favorites, favoriteIds, loading, toggleFavorite],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}
