import { createContext } from 'react'
import type { AuthContextType } from '../interfaces/AuthContextType'

export const AuthContext = createContext<AuthContextType>({
  user: null,
  role: null,
  isAdmin: false,
  isLogged: false,
  loading: true,
  roleLoading: false,
  signInWithGoogle: async () => {},
  loginWithEmail: async () => {},
  registerWithEmail: async () => {},
  logout: async () => {},
  resendVerification: async () => {},
})
