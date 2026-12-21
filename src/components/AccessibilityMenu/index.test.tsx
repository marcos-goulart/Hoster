import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, beforeEach } from 'vitest'
import { A11Y_STORAGE_KEY, AccessibilityMenu } from './index'

describe('AccessibilityMenu', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.className = ''
    document.documentElement.style.fontSize = ''
    document.documentElement.style.removeProperty('--a11y-font-scale')
  })

  it('deve abrir o popover, ajustar/resetar o tamanho da fonte e persistir no localStorage', async () => {
    const user = userEvent.setup()
    render(<AccessibilityMenu />)

    const trigger = screen.getByRole('button', { name: 'Abrir menu de acessibilidade' })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')

    await user.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('dialog', { name: 'Menu de acessibilidade' })).toBeInTheDocument()

    // Aumentar fonte (100% -> 112.5%)
    await user.click(screen.getByRole('button', { name: 'Aumentar tamanho da fonte' }))
    expect(document.documentElement.style.fontSize).toBe('112.5%')
    expect(screen.getByRole('status')).toHaveTextContent('Tamanho da fonte ajustado para 112.5%.')

    const savedAfterIncrease = JSON.parse(window.localStorage.getItem(A11Y_STORAGE_KEY) || '{}')
    expect(savedAfterIncrease.fontScale).toBe(112.5)

    // Resetar fonte (112.5% -> 100%)
    await user.click(screen.getByRole('button', { name: 'Resetar tamanho da fonte' }))
    expect(document.documentElement.style.fontSize).toBe('100%')
    expect(screen.getByRole('status')).toHaveTextContent('Tamanho da fonte redefinido para 100%.')
  })

  it('deve alternar alto contraste, destacar links, reduzir animações e fechar com Escape', async () => {
    const user = userEvent.setup()
    render(<AccessibilityMenu />)

    await user.click(screen.getByRole('button', { name: 'Abrir menu de acessibilidade' }))

    const highContrastBtn = screen.getByRole('button', { name: /Alto Contraste/i })
    await user.click(highContrastBtn)
    expect(highContrastBtn).toHaveAttribute('aria-pressed', 'true')
    expect(document.documentElement.classList.contains('a11y-high-contrast')).toBe(true)

    const highlightLinksBtn = screen.getByRole('button', { name: /Destacar Links/i })
    await user.click(highlightLinksBtn)
    expect(document.documentElement.classList.contains('a11y-highlight-links')).toBe(true)

    const reduceMotionBtn = screen.getByRole('button', { name: /Reduzir Animações/i })
    await user.click(reduceMotionBtn)
    expect(document.documentElement.classList.contains('a11y-reduce-motion')).toBe(true)

    const savedPrefs = JSON.parse(window.localStorage.getItem(A11Y_STORAGE_KEY) || '{}')
    expect(savedPrefs).toEqual({
      fontScale: 100,
      highContrast: true,
      highlightLinks: true,
      reduceMotion: true,
    })

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog', { name: 'Menu de acessibilidade' })).not.toBeInTheDocument()
  })
})
