import { vi } from 'vitest'

export interface MockAuthUser {
  uid: string
  email: string
  displayName?: string
  name?: string
  emailVerified?: boolean
  cpf?: string
  phone?: string
  phoneNumber?: string
  role?: 'GUEST' | 'HOST' | 'ADMIN'
}

export interface MockAuthState {
  user: MockAuthUser | null
  role: 'GUEST' | 'HOST' | 'ADMIN' | null
  loading: boolean
  roleLoading: boolean
  isAuthenticated: boolean
  isLogged: boolean
  isAdmin: boolean
  loginWithGoogle: ReturnType<typeof vi.fn>
  loginWithEmail: ReturnType<typeof vi.fn>
  registerWithEmail: ReturnType<typeof vi.fn>
  logout: ReturnType<typeof vi.fn>
  resendVerificationEmail: ReturnType<typeof vi.fn>
}

export function createMockUser(overrides: Partial<MockAuthUser> = {}): MockAuthUser {
  return {
    uid: 'mock-user-123',
    email: 'hospede@hoster.com.br',
    displayName: 'Ana Clara Silva',
    name: 'Ana Clara Silva',
    emailVerified: true,
    ...overrides,
  }
}

export function createMockAuthState(overrides: Partial<MockAuthState> = {}): MockAuthState {
  const user = 'user' in overrides ? (overrides.user ?? null) : createMockUser()
  const role = 'role' in overrides ? (overrides.role ?? null) : user ? (user.role ?? 'GUEST') : null
  return {
    user,
    role,
    loading: false,
    roleLoading: false,
    isAuthenticated: Boolean(user),
    isLogged: Boolean(user),
    isAdmin: role === 'ADMIN',
    loginWithGoogle: vi.fn().mockResolvedValue(undefined),
    loginWithEmail: vi.fn().mockResolvedValue(undefined),
    registerWithEmail: vi.fn().mockResolvedValue(undefined),
    logout: vi.fn().mockResolvedValue(undefined),
    resendVerificationEmail: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  }
}
