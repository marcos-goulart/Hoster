import '@testing-library/jest-dom/vitest'
import { vi } from 'vitest'

vi.mock('../services/firebase', () => ({
  auth: {
    currentUser: null,
    useDeviceLanguage: vi.fn(),
    onAuthStateChanged: vi.fn((callback: (user: unknown) => void) => {
      if (typeof callback === 'function') {
        callback(null)
      }
      return () => {}
    }),
  },
  googleProvider: {},
  default: {},
}))
