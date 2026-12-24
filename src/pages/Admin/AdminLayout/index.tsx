import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import {
  FaArrowLeft,
  FaBullhorn,
  FaChartLine,
  FaClipboardCheck,
  FaCog,
  FaMoon,
  FaSearch,
  FaSun,
} from 'react-icons/fa'
import { BrandHeader, LayoutWrapper, MainArea, NavList, Sidebar, SidebarFooter } from './styles'

const ADMIN_THEME_STORAGE_KEY = 'hoster_admin_theme'

type AdminTheme = 'light' | 'dark'

function getInitialAdminTheme(): AdminTheme {
  if (typeof window === 'undefined') return 'light'
  const stored = window.localStorage.getItem(ADMIN_THEME_STORAGE_KEY)
  return stored === 'dark' ? 'dark' : 'light'
}

export default function AdminLayout() {
  const [theme, setTheme] = useState<AdminTheme>(getInitialAdminTheme)

  const handleToggleTheme = () => {
    setTheme((prev) => {
      const next: AdminTheme = prev === 'dark' ? 'light' : 'dark'
      window.localStorage.setItem(ADMIN_THEME_STORAGE_KEY, next)
      return next
    })
  }

  return (
    <LayoutWrapper data-admin-theme={theme} data-testid="admin-layout-wrapper">
      <Sidebar>
        <div>
          <BrandHeader>
            <Link to="/admin" className="brand-title">
              Hoster Admin
            </Link>
            <span className="brand-badge">Gestão Executiva</span>
          </BrandHeader>

          <NavList aria-label="Navegação do Painel Administrativo">
            <NavLink to="/admin" end>
              <FaChartLine aria-hidden="true" />
              Dashboard
            </NavLink>
            <NavLink to="/admin/aprovacoes">
              <FaClipboardCheck aria-hidden="true" />
              Aprovações
            </NavLink>
            <NavLink to="/admin/broadcast">
              <FaBullhorn aria-hidden="true" />
              Transmissão (Broadcast)
            </NavLink>
            <NavLink to="/admin/configuracoes">
              <FaCog aria-hidden="true" />
              Configurações
            </NavLink>
            <NavLink to="/admin/auditoria">
              <FaSearch aria-hidden="true" />
              Auditoria
            </NavLink>
          </NavList>
        </div>

        <SidebarFooter>
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={handleToggleTheme}
            aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
          >
            {theme === 'dark' ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
            {theme === 'dark' ? 'Modo Claro' : 'Modo Escuro'}
          </button>

          <Link to="/">
            <FaArrowLeft aria-hidden="true" />
            Voltar ao site principal
          </Link>
        </SidebarFooter>
      </Sidebar>

      <MainArea>
        <Outlet />
      </MainArea>
    </LayoutWrapper>
  )
}
