import { renderHook, act, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { ReactNode } from 'react'
import { AuthProvider } from './AuthContext'
import { useAuth } from '../hooks/useAuth'
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  sendEmailVerification,
  signOut,
} from 'firebase/auth'

vi.mock('firebase/auth', () => ({
  onAuthStateChanged: vi.fn(),
  signInWithPopup: vi.fn(),
  signInWithEmailAndPassword: vi.fn(),
  createUserWithEmailAndPassword: vi.fn(),
  updateProfile: vi.fn(),
  sendEmailVerification: vi.fn(),
  signOut: vi.fn(),
}))

vi.mock('../services/firebase', () => ({
  auth: {
    useDeviceLanguage: vi.fn(),
    currentUser: null,
  },
  googleProvider: {},
}))

describe('AuthContext', () => {
  let authCallback: ((user: unknown) => void) | null = null

  beforeEach(() => {
    vi.clearAllMocks()
    authCallback = null
    vi.mocked(onAuthStateChanged).mockImplementation((_auth, cb) => {
      authCallback = cb as (user: unknown) => void
      return vi.fn()
    })
  })

  function wrapper({ children }: { children: ReactNode }) {
    return <AuthProvider>{children}</AuthProvider>
  }

  it('deve manter usuário deslogado se conta password não tiver e-mail verificado', async () => {
    const { result } = renderHook(() => useAuth(), { wrapper })

    act(() => {
      authCallback?.({
        uid: 'u-1',
        emailVerified: false,
        providerData: [{ providerId: 'password' }],
      })
    })

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    expect(result.current.user).toBeNull()

    act(() => {
      authCallback?.({
        uid: 'u-2',
        emailVerified: true,
        providerData: [{ providerId: 'google.com' }],
      })
    })

    expect(result.current.user?.uid).toBe('u-2')
  })

  it('deve executar loginWithEmail, registerWithEmail, signInWithGoogle, resendVerificationEmail e logout', async () => {
    vi.mocked(signInWithPopup).mockResolvedValue({} as never)
    vi.mocked(signInWithEmailAndPassword).mockResolvedValue({
      user: { emailVerified: true },
    } as never)
    vi.mocked(createUserWithEmailAndPassword).mockResolvedValue({
      user: { uid: 'new-u' },
    } as never)
    vi.mocked(updateProfile).mockResolvedValue(undefined)
    vi.mocked(sendEmailVerification).mockResolvedValue(undefined)
    vi.mocked(signOut).mockResolvedValue(undefined)

    const { result } = renderHook(() => useAuth(), { wrapper })

    await act(async () => {
      await result.current.signInWithGoogle()
      await result.current.loginWithEmail('a@b.com', '123456')
      await result.current.registerWithEmail('Ana', 'a@b.com', '123456')
      await result.current.resendVerification('a@b.com', '123456')
      await result.current.logout()
    })

    expect(signInWithPopup).toHaveBeenCalledTimes(1)
    expect(updateProfile).toHaveBeenCalled()
    expect(sendEmailVerification).toHaveBeenCalledTimes(2)
    expect(signOut).toHaveBeenCalled()
  })

  it('deve rejeitar loginWithEmail com auth/email-not-verified quando e-mail não verificado', async () => {
    vi.mocked(signInWithEmailAndPassword).mockResolvedValueOnce({
      user: { emailVerified: false },
    } as never)
    vi.mocked(signOut).mockResolvedValueOnce(undefined)

    const { result } = renderHook(() => useAuth(), { wrapper })

    await expect(
      act(async () => {
        await result.current.loginWithEmail('a@b.com', '123456')
      }),
    ).rejects.toEqual({ code: 'auth/email-not-verified' })
    expect(signOut).toHaveBeenCalled()
  })
})
