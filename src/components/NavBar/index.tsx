import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { BrandLink, Button, NavContainer, NavLinkItem } from './styles'
import { useAuth } from '../../hooks/useAuth'
import { AuthModal } from '../AuthModal/index'
import { UserDropdownMenu } from './UserDropdownMenu/index'
import { NotificationBell } from './NotificationBell/index'
import { lenisInstance } from '../../hooks/useSmoothScroll'

export function Navbar() {
  const { isLogged, logout, user } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(max-width: 768px)').matches
      : false,
  )

  const navRef = useRef<HTMLElement>(null)
  const location = useLocation()
  const navigate = useNavigate()
  const isHomePage = location.pathname === '/'
  const [prevPathname, setPrevPathname] = useState(location.pathname)

  if (prevPathname !== location.pathname) {
    setPrevPathname(location.pathname)
    setMenuOpen(false)
  }

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return

    const mediaQuery = window.matchMedia('(max-width: 768px)')
    const handleMediaChange = (e: MediaQueryListEvent) => {
      setIsMobileViewport(e.matches)
    }

    mediaQuery.addEventListener('change', handleMediaChange)
    return () => mediaQuery.removeEventListener('change', handleMediaChange)
  }, [])

  // Fecha o menu deslizante ao clicar/tocar fora da navbar
  useEffect(() => {
    if (!menuOpen) return

    function handleClickOutside(event: MouseEvent | TouchEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('touchstart', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
    }
  }, [menuOpen])

  const handleToggleMenu = () => {
    setMenuOpen(!menuOpen)
  }

  const handleCloseMenu = () => {
    setMenuOpen(false)
  }

  const handleOpenAuthModal = () => {
    handleCloseMenu()
    setIsAuthModalOpen(true)
  }

  const handleNavClick = (sectionId: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    handleCloseMenu()
    if (isHomePage) {
      const el = document.getElementById(sectionId)
      if (el) {
        if (lenisInstance) {
          lenisInstance.scrollTo(el, { duration: 1.2, offset: -80 })
        } else {
          el.scrollIntoView({ behavior: 'smooth' })
        }
      }
    } else {
      navigate('/', { state: { scrollTo: sectionId } })
    }
  }

  return (
    <>
      <NavContainer ref={navRef} $isMenuOpen={menuOpen}>
        <div className="container">
          <BrandLink className="text-words-reveal" onClick={handleCloseMenu} to="/">
            Hoster
          </BrandLink>

          <div className="nav-right-controls">
            {isLogged && isMobileViewport && (
              <NotificationBell onCloseMobileMenu={handleCloseMenu} />
            )}

            <button
              type="button"
              className="menu-toggle"
              onClick={handleToggleMenu}
              aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              aria-expanded={menuOpen}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="1.5em"
                height="1.5em"
                fill="currentColor"
                className="bi bi-list"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5z"
                />
              </svg>
            </button>
          </div>

          <nav className="navbar-collapse" aria-label="Navegação principal">
            <ul>
              {!isHomePage ? (
                <li className="nav-item mobile-home-button">
                  <NavLinkItem className="nav-home-link" onClick={handleCloseMenu} to="/">
                    Home
                  </NavLinkItem>
                </li>
              ) : (
                <>
                  <li className="nav-item">
                    <a href="#destaques" onClick={handleNavClick('destaques')}>
                      Acomodações
                    </a>
                  </li>
                  <li className="nav-item">
                    <a href="#promocoes" onClick={handleNavClick('promocoes')}>
                      Promoções
                    </a>
                  </li>
                  <li className="nav-item">
                    <a href="#diferenciais" onClick={handleNavClick('diferenciais')}>
                      Diferenciais
                    </a>
                  </li>
                </>
              )}

              <li className="nav-item login-button-item">
                {!isLogged ? (
                  <Button
                    className="btn-orange"
                    to="/login"
                    onClick={(e) => {
                      e.preventDefault()
                      handleOpenAuthModal()
                    }}
                  >
                    Login
                  </Button>
                ) : (
                  <>
                    {!isMobileViewport && <NotificationBell onCloseMobileMenu={handleCloseMenu} />}
                    <UserDropdownMenu
                      user={user}
                      onLogout={logout}
                      onCloseMobileMenu={handleCloseMenu}
                    />
                  </>
                )}
              </li>
            </ul>
          </nav>
        </div>
      </NavContainer>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </>
  )
}
