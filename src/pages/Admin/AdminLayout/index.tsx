import { Link, NavLink, Outlet } from 'react-router-dom'
import { FaArrowLeft, FaBullhorn, FaChartLine, FaCog, FaSearch } from 'react-icons/fa'
import { BrandHeader, LayoutWrapper, MainArea, NavList, Sidebar, SidebarFooter } from './styles'

export default function AdminLayout() {
  return (
    <LayoutWrapper>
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
