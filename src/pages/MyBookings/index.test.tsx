import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { MyBookingsPage } from './index'
import { AppThemeProvider } from '../../styles/themeProvider'
import { userService } from '../../services/userService'
import { createMockBookingRecord } from '../../test/mocks/hosterApi'

vi.mock('../../services/userService', () => ({
  userService: {
    getMyBookings: vi.fn(),
    cancelBooking: vi.fn(),
  },
}))

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
    info: vi.fn(),
  },
}))

describe('MyBookingsPage', () => {
  const futureCheckIn = new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString()
  const futureCheckOut = new Date(Date.now() + 13 * 24 * 60 * 60 * 1000).toISOString()

  const confirmedBooking = createMockBookingRecord({
    id: 'booking-conf-1',
    status: 'CONFIRMED',
    checkIn: futureCheckIn,
    checkOut: futureCheckOut,
    hotel: {
      id: 'h-1',
      name: 'Hotel Praia Dourada',
      city: 'Florianópolis',
      state: 'SC',
    },
  })

  const pendingBooking = createMockBookingRecord({
    id: 'booking-pend-1',
    status: 'PENDING_PAYMENT',
    checkIn: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString(),
    checkOut: new Date(Date.now() + 22 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // 30min atrás (TTL 2h ativo)
    hotel: {
      id: 'h-2',
      name: 'Pousada Serra Azul',
      city: 'Gramado',
      state: 'RS',
    },
  })

  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(userService.getMyBookings).mockResolvedValue([confirmedBooking, pendingBooking])
    vi.mocked(userService.cancelBooking).mockResolvedValue({
      ...confirmedBooking,
      status: 'CANCELLED',
    })
  })

  function renderPage() {
    return render(
      <AppThemeProvider>
        <MemoryRouter>
          <MyBookingsPage />
        </MemoryRouter>
      </AppThemeProvider>,
    )
  }

  it('deve exibir skeleton screen enquanto carrega reservas', () => {
    vi.mocked(userService.getMyBookings).mockImplementationOnce(() => new Promise(() => {}))
    renderPage()

    expect(screen.getByTestId('bookings-skeleton')).toBeInTheDocument()
  })

  it('deve listar reservas, exibir alerta de TTL pendente e filtrar por abas', async () => {
    const user = userEvent.setup()
    renderPage()

    expect(await screen.findByText('Hotel Praia Dourada')).toBeInTheDocument()
    expect(screen.getByText('Pousada Serra Azul')).toBeInTheDocument()
    expect(screen.getByTestId('pending-expiration-alert')).toBeInTheDocument()
    expect(screen.getByText(/restantes para pagar/i)).toBeInTheDocument()

    // Filtra apenas pendentes
    await user.click(screen.getByRole('tab', { name: /Pendentes/i }))
    expect(screen.queryByText('Hotel Praia Dourada')).not.toBeInTheDocument()
    expect(screen.getByText('Pousada Serra Azul')).toBeInTheDocument()

    // Filtra apenas confirmadas
    await user.click(screen.getByRole('tab', { name: /Confirmadas/i }))
    expect(screen.getByText('Hotel Praia Dourada')).toBeInTheDocument()
    expect(screen.queryByText('Pousada Serra Azul')).not.toBeInTheDocument()
  })

  it('deve permitir cancelar uma reserva com mais de 24h de antecedência', async () => {
    const user = userEvent.setup()
    renderPage()

    expect(await screen.findByText('Hotel Praia Dourada')).toBeInTheDocument()

    const cancelButtons = screen.getAllByRole('button', { name: /Cancelar Reserva/i })
    await user.click(cancelButtons[0])

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Sim, Cancelar/i }))

    await waitFor(() => {
      expect(userService.cancelBooking).toHaveBeenCalledWith('booking-conf-1')
    })
  })
})
