import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import PaymentPage from './index'
import { AppThemeProvider } from '../../styles/themeProvider'
import { userService } from '../../services/userService'
import { createMockBookingRecord } from '../../test/mocks/hosterApi'
import { createMockAuthState } from '../../test/mocks/firebaseAuth'

vi.mock('../../components/NavBar', () => ({
  Navbar: () => <nav data-testid="navbar-mock" />,
}))

vi.mock('../../components/Footer', () => ({
  Footer: () => <footer data-testid="footer-mock" />,
}))

vi.mock('../../hooks/useAuth', () => ({
  useAuth: () => createMockAuthState(),
}))

vi.mock('../../services/userService', () => ({
  userService: {
    getBookingById: vi.fn(),
    confirmBooking: vi.fn(),
    sendPaymentReminder: vi.fn().mockResolvedValue(undefined),
  },
}))

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
    info: vi.fn(),
  },
}))

describe('PaymentPage', () => {
  const pendingBooking = createMockBookingRecord({
    id: 'pay-booking-1',
    status: 'PENDING_PAYMENT',
    totalPrice: 1020,
    nights: 2,
    roomPricePerNight: 450,
    serviceFee: 120,
  })

  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(userService.getBookingById).mockResolvedValue(pendingBooking)
    vi.mocked(userService.confirmBooking).mockResolvedValue({
      ...pendingBooking,
      status: 'CONFIRMED',
    })
  })

  function renderPaymentPage() {
    return render(
      <AppThemeProvider>
        <MemoryRouter initialEntries={['/pagamento/pay-booking-1']}>
          <Routes>
            <Route path="/pagamento/:bookingId" element={<PaymentPage />} />
          </Routes>
        </MemoryRouter>
      </AppThemeProvider>,
    )
  }

  it('deve exibir skeleton screen enquanto busca detalhes da reserva', () => {
    vi.mocked(userService.getBookingById).mockImplementationOnce(() => new Promise(() => {}))
    renderPaymentPage()

    expect(screen.getByTestId('payment-loading-skeleton')).toBeInTheDocument()
  })

  it('deve exibir pagamento PIX por padrão e confirmar pagamento ao clicar em confirmar', async () => {
    const user = userEvent.setup()
    renderPaymentPage()

    const confirmBtn = await screen.findByRole('button', {
      name: /Confirmar Pagamento/i,
    })
    expect(screen.getByAltText('QR Code PIX')).toBeInTheDocument()

    await user.click(confirmBtn)

    await waitFor(() => {
      expect(userService.confirmBooking).toHaveBeenCalledWith('pay-booking-1')
    })
  })

  it('deve validar número de cartão via Luhn e confirmar quando os dados forem válidos', async () => {
    const user = userEvent.setup()
    renderPaymentPage()

    const cardTab = await screen.findByRole('button', { name: /Cartão de Crédito/i })
    await user.click(cardTab)

    const cardNumberInput = screen.getByLabelText(/Número do Cartão/i)
    await user.type(cardNumberInput, '4111111111111112')

    const confirmBtn = screen.getByRole('button', { name: /Confirmar Pagamento/i })
    await user.click(confirmBtn)

    expect(screen.getByText('Número de cartão de crédito inválido.')).toBeInTheDocument()
    expect(userService.confirmBooking).not.toHaveBeenCalled()

    await user.clear(cardNumberInput)
    await user.type(cardNumberInput, '4532015112830366')
    await user.type(screen.getByLabelText(/Nome impresso no cartão/i), 'Ana Clara Silva')
    await user.type(screen.getByLabelText(/Validade/i), '12/30')
    await user.type(screen.getByLabelText(/CVC/i), '123')

    await user.click(confirmBtn)

    await waitFor(() => {
      expect(userService.confirmBooking).toHaveBeenCalledWith('pay-booking-1')
    })
  })
})
