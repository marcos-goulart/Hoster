import type { User } from 'firebase/auth'

export type UserRole = 'GUEST' | 'HOST' | 'ADMIN'

export type AuthUser = User & {
  role?: UserRole
}

export interface AuthContextType {
  user: AuthUser | null
  role: UserRole | null
  isAdmin: boolean
  isLogged: boolean
  loading: boolean
  roleLoading: boolean
  signInWithGoogle: () => Promise<void>
  loginWithEmail: (email: string, password: string) => Promise<void>
  registerWithEmail: (name: string, email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  resendVerification: (email: string, pass: string) => Promise<void>
}
