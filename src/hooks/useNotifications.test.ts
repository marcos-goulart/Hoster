import { renderHook, act, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createElement, type ReactNode } from 'react'
import { useNotifications } from './useNotifications'
import { notificationService } from '../services/notificationService'
import { createMockAuthState } from '../test/mocks/firebaseAuth'

let mockAuth = createMockAuthState()

vi.mock('./useAuth', () => ({
  useAuth: () => mockAuth,
}))

vi.mock('../services/notificationService', () => ({
  notificationService: {
    getNotifications: vi.fn(),
    markAsRead: vi.fn(),
    markAllAsRead: vi.fn(),
    deleteNotification: vi.fn(),
    deleteAllNotifications: vi.fn(),
  },
}))

describe('useNotifications hook', () => {
  const sampleNotifs = [
    {
      id: 'n-1',
      type: 'BOOKING_CONFIRMED' as const,
      title: 'Reserva confirmada',
      message: 'Sua reserva foi aprovada.',
      isRead: false,
      isGlobal: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'n-2',
      type: 'PROMOTION' as const,
      title: 'Promoção 15%',
      message: 'Desconto especial.',
      isRead: true,
      isGlobal: true,
      createdAt: new Date().toISOString(),
    },
  ]

  beforeEach(() => {
    vi.clearAllMocks()
    mockAuth = createMockAuthState()
    vi.mocked(notificationService.getNotifications).mockResolvedValue({
      notifications: sampleNotifs,
      unreadCount: 1,
    })
    vi.mocked(notificationService.markAsRead).mockResolvedValue({
      ...sampleNotifs[0],
      isRead: true,
    })
    vi.mocked(notificationService.markAllAsRead).mockResolvedValue(undefined)
    vi.mocked(notificationService.deleteNotification).mockResolvedValue(undefined)
    vi.mocked(notificationService.deleteAllNotifications).mockResolvedValue(undefined)
  })

  function wrapper({ children }: { children: ReactNode }) {
    return createElement(MemoryRouter, null, children)
  }

  it('deve carregar notificações, marcar individualmente e excluir notificações', async () => {
    const { result } = renderHook(() => useNotifications(), { wrapper })

    await waitFor(() => {
      expect(result.current.notifications).toHaveLength(2)
    })
    expect(result.current.unreadCount).toBe(1)

    await act(async () => {
      await result.current.markAsRead('n-1')
    })
    expect(notificationService.markAsRead).toHaveBeenCalledWith('n-1')
    expect(result.current.unreadCount).toBe(0)

    await act(async () => {
      await result.current.deleteNotification('n-2')
    })
    expect(notificationService.deleteNotification).toHaveBeenCalledWith('n-2')
    expect(result.current.notifications).toHaveLength(1)

    await act(async () => {
      await result.current.deleteAllNotifications()
    })
    expect(notificationService.deleteAllNotifications).toHaveBeenCalled()
    expect(result.current.notifications).toHaveLength(0)
  })

  it('deve marcar todas as notificações como lidas quando houver não lidas', async () => {
    const { result } = renderHook(() => useNotifications(), { wrapper })

    await waitFor(() => {
      expect(result.current.unreadCount).toBe(1)
    })

    await act(async () => {
      await result.current.markAllAsRead()
    })
    expect(notificationService.markAllAsRead).toHaveBeenCalled()
    expect(result.current.unreadCount).toBe(0)
  })
})
