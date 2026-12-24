import { useEffect, useRef, type ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useAuth } from '../../hooks/useAuth'

interface HostRouteProps {
  children: ReactNode
}

export function HostRoute({ children }: HostRouteProps) {
  const { user, role, isLogged, loading, roleLoading } = useAuth()
  const notifiedRef = useRef(false)

  const isChecking = loading || roleLoading
  const effectiveRole = user?.role ?? role
  const hasHostAccess = isLogged && (effectiveRole === 'HOST' || effectiveRole === 'ADMIN')

  useEffect(() => {
    if (!isChecking && !hasHostAccess && !notifiedRef.current) {
      notifiedRef.current = true
      toast.error('Acesso restrito a anfitriões e administradores.')
    }
  }, [isChecking, hasHostAccess])

  if (isChecking) {
    return (
      <div
        role="status"
        aria-live="polite"
        style={{
          minHeight: '60vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#5C4033',
          fontSize: '0.95rem',
        }}
      >
        Validando permissões de anfitrião...
      </div>
    )
  }

  if (!hasHostAccess) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}
