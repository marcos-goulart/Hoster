import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, it, expect, beforeEach } from 'vitest'
import AdminLayout from './index'

describe('AdminLayout', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('deve alternar entre Modo Claro e Modo Escuro com persistência em localStorage', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<div>Conteúdo Dashboard</div>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    )

    const wrapper = screen.getByTestId('admin-layout-wrapper')
    expect(wrapper).toHaveAttribute('data-admin-theme', 'light')

    const toggleBtn = screen.getByRole('button', { name: /Ativar modo escuro/i })
    await user.click(toggleBtn)

    expect(wrapper).toHaveAttribute('data-admin-theme', 'dark')
    expect(window.localStorage.getItem('hoster_admin_theme')).toBe('dark')

    const lightBtn = screen.getByRole('button', { name: /Ativar modo claro/i })
    await user.click(lightBtn)

    expect(wrapper).toHaveAttribute('data-admin-theme', 'light')
    expect(window.localStorage.getItem('hoster_admin_theme')).toBe('light')
  })
})
