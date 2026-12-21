import { useEffect } from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import { Toaster } from 'sonner'

import { AppRoutes } from './routes'

import { AppThemeProvider } from './styles/themeProvider'
import { GlobalStyle } from './styles/global'
import { Normalize } from 'styled-normalize'
import { AuthProvider } from './context/AuthContext'
import { FavoritesProvider } from './context/FavoritesContext'
import { PageLoadingProvider } from './context/PageLoadingProvider'
import { PageLoadingOverlay } from './components/PageLoadingOverlay'
import { ScrollManager } from './components/ScrollManager'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { useAuth } from './hooks/useAuth'
import { CustomScrollbar } from './components/CustomScrollBar/CustomScrollbar'
import { ErrorBoundary } from './components/ErrorBoundary'
import { SkipLink } from './components/SkipLink'
import { AccessibilityMenu } from './components/AccessibilityMenu'

function AppShell() {
  const { loading: authLoading } = useAuth()

  useEffect(() => {
    if (authLoading) return

    ;(window as unknown as { __hosterAppReady?: boolean }).__hosterAppReady = true
    window.dispatchEvent(new CustomEvent('hoster:app-ready'))

    const loader = document.getElementById('initial-loader')
    if (!loader) return

    loader.classList.add('fade-out')
    const removeTimer = setTimeout(() => {
      loader.remove()
    }, 320)

    return () => {
      clearTimeout(removeTimer)
    }
  }, [authLoading])

  return (
    <AppThemeProvider>
      <SkipLink />
      <CustomScrollbar />
      <Toaster position="top-right" richColors closeButton />
      <ScrollManager />
      <AppRoutes />
      <AccessibilityMenu />
      <PageLoadingOverlay />
      <GlobalStyle />
      <Normalize />
    </AppThemeProvider>
  )
}

export default function App() {
  useSmoothScroll()

  return (
    <ErrorBoundary>
      <Router>
        <PageLoadingProvider>
          <AuthProvider>
            <FavoritesProvider>
              <AppShell />
            </FavoritesProvider>
          </AuthProvider>
        </PageLoadingProvider>
      </Router>
    </ErrorBoundary>
  )
}
