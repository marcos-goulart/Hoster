import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { lenisInstance } from '../../hooks/useSmoothScroll'

const STORAGE_KEY = 'hoster_scroll_positions'
const memoryScrollMap = new Map<string, number>()

function readStoredPosition(key: string): number | null {
  if (memoryScrollMap.has(key)) {
    return memoryScrollMap.get(key) ?? null
  }
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Record<string, number>
    return typeof parsed[key] === 'number' ? parsed[key] : null
  } catch {
    return null
  }
}

function saveStoredPosition(key: string, y: number): void {
  memoryScrollMap.set(key, y)
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    const parsed = raw ? (JSON.parse(raw) as Record<string, number>) : {}
    parsed[key] = y
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(parsed))
  } catch {
    // Ignora caso sessionStorage não esteja disponível
  }
}

function applyScroll(y: number): void {
  window.scrollTo(0, y)
  if (lenisInstance) {
    lenisInstance.scrollTo(y, { immediate: true })
  }
}

export function ScrollManager() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const activeKey = location.key || `${location.pathname}${location.search}`
  const activeKeyRef = useRef(activeKey)
  const latestScrollYRef = useRef(0)

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  // Mantém a posição de rolagem atualizada para a rota ativa
  useEffect(() => {
    activeKeyRef.current = activeKey
    latestScrollYRef.current = window.scrollY

    let rafId: number | null = null
    const handleScroll = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(() => {
        latestScrollYRef.current = window.scrollY
        saveStoredPosition(activeKeyRef.current, latestScrollYRef.current)
        rafId = null
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', handleScroll)
      saveStoredPosition(activeKey, latestScrollYRef.current)
    }
  }, [activeKey])

  // Reseta para o topo em PUSH/REPLACE e restaura posição salva em POP
  useEffect(() => {
    // Se houver scrollTo explícito no state (ex: navegação para seção na Home), deixa a página tratar
    const hasSectionTarget = Boolean((location.state as { scrollTo?: string } | null)?.scrollTo)
    if (hasSectionTarget) return

    if (navigationType === 'POP') {
      const savedY = readStoredPosition(activeKey)
      if (savedY !== null && savedY > 0) {
        let attempts = 0
        const maxAttempts = 12

        const tryRestore = () => {
          const maxScrollable =
            document.documentElement.scrollHeight - document.documentElement.clientHeight

          if (maxScrollable >= savedY || attempts >= maxAttempts) {
            applyScroll(Math.min(savedY, Math.max(maxScrollable, 0)))
            return
          }

          attempts += 1
          window.setTimeout(() => {
            window.requestAnimationFrame(tryRestore)
          }, 80)
        }

        window.requestAnimationFrame(tryRestore)
      } else {
        applyScroll(0)
      }
      return
    }

    // PUSH ou REPLACE -> força imediatamente o scroll para o topo
    applyScroll(0)
    const rafId = window.requestAnimationFrame(() => {
      applyScroll(0)
    })

    return () => {
      window.cancelAnimationFrame(rafId)
    }
  }, [activeKey, navigationType, location.state])

  return null
}
