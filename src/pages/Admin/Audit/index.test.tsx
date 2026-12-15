import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import AdminAuditPage from './index'
import { searchAdminAudit } from '../../../services/admin'

vi.mock('../../../services/admin', () => ({
  searchAdminAudit: vi.fn(),
}))

describe('AdminAuditPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('deve buscar por termo, exibir resultados estruturados de usuários, reservas e hotéis', async () => {
    const user = userEvent.setup()
    vi.mocked(searchAdminAudit).mockResolvedValue({
      query: 'ana@hoster.com',
      users: [
        {
          id: 'u-1',
          firebaseUid: 'fb-u-1',
          name: 'Ana Silva',
          email: 'ana@hoster.com',
          role: 'GUEST',
          createdAt: '2026-10-01T00:00:00.000Z',
        },
      ],
      bookings: [
        {
          id: 'bk-100',
          userId: 'u-1',
          status: 'CONFIRMED',
          totalPrice: 1450,
          checkIn: '2027-01-10T00:00:00.000Z',
          checkOut: '2027-01-13T00:00:00.000Z',
          guestFullName: 'Ana Silva',
          guestEmail: 'ana@hoster.com',
          guestDocument: '123.456.789-00',
          period: 'Manhã',
          room: {
            id: 'rm-1',
            title: 'Suíte Frente Mar',
            hotel: {
              id: 'ht-1',
              name: 'Hotel Atlântico',
              city: 'Rio de Janeiro',
              state: 'RJ',
            },
          },
        },
      ],
      hotels: [
        {
          id: 'ht-1',
          name: 'Hotel Atlântico',
          city: 'Rio de Janeiro',
          state: 'RJ',
          ratingScore: 4.9,
          reviewCount: 42,
        },
      ],
    })

    render(<AdminAuditPage />)
    expect(screen.getByText('Pronto para auditar')).toBeInTheDocument()

    const searchInput = screen.getByLabelText(/Buscar por ID, e-mail ou documento/i)
    await user.type(searchInput, 'ana@hoster.com')
    await user.click(screen.getByRole('button', { name: 'Buscar' }))

    await waitFor(() => {
      expect(searchAdminAudit).toHaveBeenCalledWith('ana@hoster.com')
    })

    expect(await screen.findByRole('tab', { name: 'Reservas (1)' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Usuários (1)' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Hotéis (1)' })).toBeInTheDocument()
    expect(screen.getByText('#bk-100')).toBeInTheDocument()
    expect(screen.getByText('CONFIRMED')).toBeInTheDocument()
    expect(screen.getByText('Hotel: Hotel Atlântico')).toBeInTheDocument()
    expect(screen.getByText('GUEST')).toBeInTheDocument()
  })

  it('deve exibir estado vazio quando não houver resultados para o termo pesquisado', async () => {
    const user = userEvent.setup()
    vi.mocked(searchAdminAudit).mockResolvedValue({
      query: 'termo-inexistente',
      users: [],
      bookings: [],
      hotels: [],
    })

    render(<AdminAuditPage />)
    const searchInput = screen.getByLabelText(/Buscar por ID, e-mail ou documento/i)
    await user.type(searchInput, 'termo-inexistente')
    await user.click(screen.getByRole('button', { name: 'Buscar' }))

    expect(
      await screen.findByText('Nenhum registro encontrado para o termo pesquisado.'),
    ).toBeInTheDocument()
  })
})
