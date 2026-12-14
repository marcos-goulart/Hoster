import { useEffect, useRef, type ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useAuth } from '../../hooks/useAuth'

interface AdminRouteProps {
  children: ReactNode
}

export function AdminRoute({ children }: AdminRouteProps) {
  const { user, role, isLogged, loading, roleLoading } = useAuth()
  const notifiedRef = useRef(false)

  const isChecking = loading || roleLoading
  const hasAdminAccess = isLogged && (user?.role === 'ADMIN' || role === 'ADMIN')

  useEffect(() => {
    if (!isChecking && !hasAdminAccess && !notifiedRef.current) {
      notifiedRef.current = true
      toast.error('Acesso restrito a administradores.')
    }
  }, [isChecking, hasAdminAccess])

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
        Validando permissões administrativas...
      </div>
    )
  }

  if (!hasAdminAccess) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}
