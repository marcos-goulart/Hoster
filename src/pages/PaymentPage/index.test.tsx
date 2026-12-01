import { render, screen, waitFor } from '@testing-library/react'
import type * as ReactRouterDom from 'react-router-dom'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { AppThemeProvider } from '../../styles/themeProvider'
import PaymentPage from './index'
import { userService } from '../../services/userService'

const mockNavigate = vi.fn()

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof ReactRouterDom>('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

vi.mock('../../hooks/useAuth', () => ({
  useAuth: () => ({
    isLogged: true,
    user: { uid: 'user-1', displayName: 'Marcos Goulart', email: 'marcos@hoster.com' },
    logout: vi.fn(),
  }),
}))

vi.mock('../../services/firebase', () => ({
  auth: {
    currentUser: {
      uid: 'user-1',
      getIdToken: vi.fn().mockResolvedValue('mock-firebase-token'),
    },
  },
}))

vi.mock('../../services/notificationService', () => ({
  notificationService: {
    getNotifications: vi.fn().mockResolvedValue({ notifications: [], unreadCount: 0 }),
    markAsRead: vi.fn(),
    markAllAsRead: vi.fn(),
    deleteNotification: vi.fn(),
    deleteAllNotifications: vi.fn(),
  },
}))

vi.mock('../../services/userService', () => ({
  userService: {
    getBookingById: vi.fn(),
    sendPaymentReminder: vi.fn().mockResolvedValue(undefined),
    confirmBooking: vi.fn(),
  },
}))

describe('PaymentPage', () => {
  const mockBooking = {
    id: 'booking-real-123',
    status: 'PENDING_PAYMENT',
    totalPrice: 1320,
    roomPricePerNight: 400,
    serviceFee: 120,
    guestFullName: 'Ana Silva',
    checkIn: '2026-12-10T00:00:00.000Z',
    checkOut: '2026-12-13T00:00:00.000Z',
    nights: 3,
    period: 'Tarde',
    hotel: {
      id: 'hotel-1',
      name: 'Hotel Serra Real',
      address: 'Rua das Hortênsias, 400',
      city: 'Gramado',
      state: 'RS',
      photos: ['https://example.com/hotel.jpg'],
    },
    room: {
      id: 'room-1',
      title: 'Suíte Luxo Montanha',
      pricePerNight: 400,
    },
  }

  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(userService.getBookingById).mockResolvedValue(mockBooking)
    vi.mocked(userService.sendPaymentReminder).mockResolvedValue(undefined)
  })

  const renderPaymentPage = (initialEntry = '/pagamento/booking-real-123') =>
    render(
      <AppThemeProvider>
        <MemoryRouter initialEntries={[initialEntry]}>
          <Routes>
            <Route path="/pagamento/:bookingId" element={<PaymentPage />} />
          </Routes>
        </MemoryRouter>
      </AppThemeProvider>,
    )

  it('deve reconstruir a página buscando os dados reais via GET /api/bookings/:id sem fallback mockado', async () => {
    renderPaymentPage()

    expect(screen.getByTestId('payment-loading-skeleton')).toBeInTheDocument()

    await waitFor(() => {
      expect(screen.getByText('Hotel Serra Real')).toBeInTheDocument()
    })

    expect(userService.getBookingById).toHaveBeenCalledWith('booking-real-123')
    expect(screen.getAllByText(/Suíte Luxo Montanha/i).length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText('Ana Silva')).toBeInTheDocument()
    expect(screen.queryByText('Grand Palace Resort & Spa')).not.toBeInTheDocument()
  })

  it('deve redirecionar para /minhas-viagens se a reserva já estiver CONFIRMED', async () => {
    vi.mocked(userService.getBookingById).mockResolvedValueOnce({
      ...mockBooking,
      status: 'CONFIRMED',
    })

    renderPaymentPage()

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/minhas-viagens', { replace: true })
    })
  })

  it('deve disparar lembrete de pagamento ao desmontar a página sem concluir o pagamento', async () => {
    const { unmount } = renderPaymentPage()

    await waitFor(() => {
      expect(screen.getByText('Hotel Serra Real')).toBeInTheDocument()
    })

    unmount()

    expect(userService.sendPaymentReminder).toHaveBeenCalledTimes(1)
    expect(userService.sendPaymentReminder).toHaveBeenCalledWith('booking-real-123')
  })

  it('deve disparar fetch com keepalive no evento pagehide ao fechar a aba sem duplicar no unmount', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(JSON.stringify({ success: true })))

    const { unmount } = renderPaymentPage()

    await waitFor(() => {
      expect(screen.getByText('Hotel Serra Real')).toBeInTheDocument()
    })

    window.dispatchEvent(new Event('pagehide'))

    expect(fetchSpy).toHaveBeenCalledTimes(1)
    expect(fetchSpy).toHaveBeenCalledWith(
      expect.stringContaining('/bookings/booking-real-123/payment-reminder'),
      expect.objectContaining({
        method: 'POST',
        keepalive: true,
        headers: expect.objectContaining({
          Authorization: 'Bearer mock-firebase-token',
        }),
      }),
    )

    // Ao desmontar depois do pagehide, não deve disparar novamente
    unmount()
    expect(userService.sendPaymentReminder).not.toHaveBeenCalled()

    fetchSpy.mockRestore()
  })
})
