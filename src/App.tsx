import { useEffect } from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import { Toaster } from 'sonner'

import { AppRoutes } from './routes'

import { AppThemeProvider } from './styles/themeProvider'
import { GlobalStyle } from './styles/global'
import { Normalize } from 'styled-normalize'
import { AuthProvider } from './context/AuthContext'
import { PageLoadingProvider } from './context/PageLoadingProvider'
import { PageLoadingOverlay } from './components/PageLoadingOverlay'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { useAuth } from './hooks/useAuth'
import { CustomScrollbar } from './components/CustomScrollBar/CustomScrollbar'

function AppShell() {
  const { loading: authLoading } = useAuth()

  useEffect(() => {
    if (authLoading) return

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
      <CustomScrollbar />
      <Toaster position="top-right" richColors closeButton />
      <AppRoutes />
      <PageLoadingOverlay />
      <GlobalStyle />
      <Normalize />
    </AppThemeProvider>
  )
}

export default function App() {
  useSmoothScroll()

  return (
    <Router>
      <PageLoadingProvider>
        <AuthProvider>
          <AppShell />
        </AuthProvider>
      </PageLoadingProvider>
    </Router>
  )
}
