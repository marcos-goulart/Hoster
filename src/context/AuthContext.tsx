import { useState, useEffect, useMemo } from 'react'
import type { ReactNode } from 'react'
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  sendEmailVerification,
  signOut,
} from 'firebase/auth'

import { auth, googleProvider } from '../services/firebase'
import api from '../services/api'
import { logger } from '../services/logger'
import type { AuthUser, UserRole } from '../interfaces/AuthContextType'
import { AuthContext } from './AuthContextInstance'

auth.useDeviceLanguage()

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [role, setRole] = useState<UserRole | null>(null)
  const [loading, setLoading] = useState(true)
  const [roleLoading, setRoleLoading] = useState(false)

  useEffect(() => {
    let active = true

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        // Verifica se é uma conta de e-mail/senha que ainda não foi verificada
        const isPasswordAccount = currentUser.providerData.some((p) => p.providerId === 'password')

        if (isPasswordAccount && !currentUser.emailVerified) {
          // Mantém o usuário como deslogado para a aplicação não disparar requisições privadas
          setUser(null)
          setRole(null)
          setLoading(false)
          setRoleLoading(false)
          return
        }
      }

      const authUser = currentUser as AuthUser | null
      setUser(authUser)
      setLoading(false)

      if (!authUser) {
        setRole(null)
        setRoleLoading(false)
        return
      }

      const fallbackRole: UserRole = authUser.role ?? 'GUEST'
      setRole(fallbackRole)
      setRoleLoading(true)

      void api
        .get<{ user?: { role?: UserRole }; role?: UserRole }>('/auth/me')
        .then((res) => {
          if (!active) return
          const resolvedRole = res?.data?.user?.role || res?.data?.role || fallbackRole
          setRole(resolvedRole)
        })
        .catch(() => {
          if (!active) return
          setRole(fallbackRole)
        })
        .finally(() => {
          if (active) {
            setRoleLoading(false)
          }
        })
    })

    return () => {
      active = false
      unsubscribe()
    }
  }, [])

  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider)
    } catch (error) {
      logger.error('Erro ao realizar login com o google', error, { scope: 'AuthContext' })
      throw error
    }
  }

  const loginWithEmail = async (email: string, password: string) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password)

      // Verifica se o e-mail foi validado antes de permitir o acesso
      if (!userCredential.user.emailVerified) {
        await signOut(auth)
        // Lança um erro customizado para o nosso tratador capturar
        throw { code: 'auth/email-not-verified' }
      }
    } catch (error) {
      logger.error('Erro ao realizar login com o e-mail/senha', error, { scope: 'AuthContext' })
      throw error
    }
  }

  const registerWithEmail = async (name: string, email: string, password: string) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)

      // Atualiza o nome de exibição no perfil do Firebase
      await updateProfile(userCredential.user, { displayName: name })

      // Envia o e-mail de verificação
      await sendEmailVerification(userCredential.user)

      // Força o logout imediato para que ele não acesse rotas privadas sem verificar
      await signOut(auth)
      setUser(null)
    } catch (error) {
      logger.error('Erro ao criar conta', error, { scope: 'AuthContext' })
      throw error
    }
  }

  const logout = async () => {
    try {
      await signOut(auth)
    } catch (error) {
      logger.error('Erro ao encerrar sessão', error, { scope: 'AuthContext' })
      throw error
    }
  }

  // Função para reenviar o e-mail caso o usuário precise
  const resendVerification = async (email: string, password: string) => {
    try {
      // O Firebase exige autenticação temporária para disparar o e-mail novamente
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      await sendEmailVerification(userCredential.user)
      await signOut(auth)
    } catch (error) {
      logger.error('Erro ao reenviar verificação', error, { scope: 'AuthContext' })
      throw error
    }
  }

  const isLogged = Boolean(user)
  const isAdmin = role === 'ADMIN'

  const userWithRole = useMemo<AuthUser | null>(() => {
    if (!user) return null
    if (!role || user.role === role) return user
    return Object.assign(Object.create(Object.getPrototypeOf(user)), user, { role })
  }, [user, role])

  return (
    <AuthContext.Provider
      value={{
        user: userWithRole,
        role,
        isAdmin,
        isLogged,
        loading,
        roleLoading,
        signInWithGoogle,
        loginWithEmail,
        registerWithEmail,
        logout,
        resendVerification,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export { AuthContext }
