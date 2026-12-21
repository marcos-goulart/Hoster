import { useEffect, useRef, useState } from 'react'
import { FaTimes, FaUniversalAccess } from 'react-icons/fa'
import { A11yWrapper, PopoverPanel, ToggleOption, TriggerButton } from './styles'

export const A11Y_STORAGE_KEY = 'hoster_a11y_prefs'
const FONT_SCALES = [87.5, 100, 112.5, 125] as const

export interface AccessibilityPreferences {
  fontScale: number
  highContrast: boolean
  highlightLinks: boolean
  reduceMotion: boolean
}

const DEFAULT_PREFS: AccessibilityPreferences = {
  fontScale: 100,
  highContrast: false,
  highlightLinks: false,
  reduceMotion: false,
}

function loadPreferences(): AccessibilityPreferences {
  if (typeof window === 'undefined') return DEFAULT_PREFS
  try {
    const raw = window.localStorage.getItem(A11Y_STORAGE_KEY)
    if (!raw) return DEFAULT_PREFS
    const parsed = JSON.parse(raw) as Partial<AccessibilityPreferences>
    return {
      fontScale: typeof parsed.fontScale === 'number' ? parsed.fontScale : 100,
      highContrast: Boolean(parsed.highContrast),
      highlightLinks: Boolean(parsed.highlightLinks),
      reduceMotion: Boolean(parsed.reduceMotion),
    }
  } catch {
    return DEFAULT_PREFS
  }
}

function applyPreferencesToDocument(prefs: AccessibilityPreferences): void {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.style.setProperty('--a11y-font-scale', `${prefs.fontScale}%`)
  root.style.fontSize = `${prefs.fontScale}%`
  root.classList.toggle('a11y-high-contrast', prefs.highContrast)
  root.classList.toggle('a11y-highlight-links', prefs.highlightLinks)
  root.classList.toggle('a11y-reduce-motion', prefs.reduceMotion)
}

export function AccessibilityMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const [prefs, setPrefs] = useState<AccessibilityPreferences>(loadPreferences)
  const [announcement, setAnnouncement] = useState('')
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    applyPreferencesToDocument(prefs)
    try {
      window.localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(prefs))
    } catch {
      // Ignora erro de armazenamento indisponível
    }
  }, [prefs])

  useEffect(() => {
    if (!isOpen) return

    function handleClickOutside(event: MouseEvent | TouchEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('touchstart', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const updateFontScale = (direction: 'decrease' | 'reset' | 'increase') => {
    setPrefs((prev) => {
      if (direction === 'reset') {
        setAnnouncement('Tamanho da fonte redefinido para 100%.')
        return { ...prev, fontScale: 100 }
      }
      const currentIdx = FONT_SCALES.indexOf(prev.fontScale as (typeof FONT_SCALES)[number])
      const baseIdx = currentIdx === -1 ? 1 : currentIdx
      const nextIdx =
        direction === 'increase'
          ? Math.min(FONT_SCALES.length - 1, baseIdx + 1)
          : Math.max(0, baseIdx - 1)
      const nextScale = FONT_SCALES[nextIdx]
      setAnnouncement(`Tamanho da fonte ajustado para ${nextScale}%.`)
      return { ...prev, fontScale: nextScale }
    })
  }

  const togglePreference = (
    key: 'highContrast' | 'highlightLinks' | 'reduceMotion',
    label: string,
  ) => {
    setPrefs((prev) => {
      const nextValue = !prev[key]
      setAnnouncement(`${label} ${nextValue ? 'ativado' : 'desativado'}.`)
      return { ...prev, [key]: nextValue }
    })
  }

  return (
    <A11yWrapper ref={wrapperRef}>
      <div role="status" aria-live="polite" className="sr-only">
        {announcement}
      </div>

      {isOpen && (
        <PopoverPanel id="a11y-menu-popover" role="dialog" aria-label="Menu de acessibilidade">
          <div className="panel-header">
            <h2>Acessibilidade</h2>
            <button
              type="button"
              className="btn-close"
              aria-label="Fechar menu de acessibilidade"
              onClick={() => setIsOpen(false)}
            >
              <FaTimes aria-hidden="true" />
            </button>
          </div>

          <span className="section-label">Tamanho da Fonte ({prefs.fontScale}%)</span>
          <div className="font-controls">
            <button
              type="button"
              aria-label="Diminuir tamanho da fonte"
              disabled={prefs.fontScale <= FONT_SCALES[0]}
              onClick={() => updateFontScale('decrease')}
            >
              A-
            </button>
            <button
              type="button"
              aria-label="Resetar tamanho da fonte"
              onClick={() => updateFontScale('reset')}
            >
              Resetar (100%)
            </button>
            <button
              type="button"
              aria-label="Aumentar tamanho da fonte"
              disabled={prefs.fontScale >= FONT_SCALES[FONT_SCALES.length - 1]}
              onClick={() => updateFontScale('increase')}
            >
              A+
            </button>
          </div>

          <span className="section-label">Visual & Movimento</span>
          <div className="toggles-list">
            <ToggleOption
              type="button"
              aria-pressed={prefs.highContrast}
              $active={prefs.highContrast}
              onClick={() => togglePreference('highContrast', 'Alto contraste')}
            >
              <span>Alto Contraste</span>
              <span className="status-pill">{prefs.highContrast ? 'Ativo' : 'Inativo'}</span>
            </ToggleOption>

            <ToggleOption
              type="button"
              aria-pressed={prefs.highlightLinks}
              $active={prefs.highlightLinks}
              onClick={() => togglePreference('highlightLinks', 'Destacar links')}
            >
              <span>Destacar Links</span>
              <span className="status-pill">{prefs.highlightLinks ? 'Ativo' : 'Inativo'}</span>
            </ToggleOption>

            <ToggleOption
              type="button"
              aria-pressed={prefs.reduceMotion}
              $active={prefs.reduceMotion}
              onClick={() => togglePreference('reduceMotion', 'Reduzir animações')}
            >
              <span>Reduzir Animações</span>
              <span className="status-pill">{prefs.reduceMotion ? 'Ativo' : 'Inativo'}</span>
            </ToggleOption>
          </div>
        </PopoverPanel>
      )}

      <TriggerButton
        type="button"
        aria-label="Abrir menu de acessibilidade"
        aria-expanded={isOpen}
        aria-controls="a11y-menu-popover"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <FaUniversalAccess aria-hidden="true" />
      </TriggerButton>
    </A11yWrapper>
  )
}
