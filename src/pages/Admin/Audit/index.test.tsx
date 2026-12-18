import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import AdminAuditPage from './index'
import { cancelBookingByAdmin, searchAdminAudit, updateUserRole } from '../../../services/admin'
import { createMockAuthState, createMockUser } from '../../../test/mocks/firebaseAuth'

vi.mock('../../../hooks/useAuth', () => ({
  useAuth: () =>
    createMockAuthState({
      user: createMockUser({ uid: 'fb-admin-self', role: 'ADMIN' }),
      role: 'ADMIN',
      isAdmin: true,
    }),
}))

vi.mock('../../../services/admin', () => ({
  searchAdminAudit: vi.fn(),
  updateUserRole: vi.fn(),
  cancelBookingByAdmin: vi.fn(),
}))

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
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
    expect(screen.getAllByText('GUEST').length).toBeGreaterThan(0)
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

  it('deve permitir alterar papel de usuário, bloquear auto-rebaixamento e cancelar reserva com motivo', async () => {
    const user = userEvent.setup()
    vi.mocked(searchAdminAudit).mockResolvedValue({
      query: 'teste',
      users: [
        {
          id: 'u-guest',
          firebaseUid: 'fb-guest',
          name: 'Carlos Hóspede',
          email: 'carlos@hoster.com',
          role: 'GUEST',
          createdAt: '2026-10-01T00:00:00.000Z',
        },
        {
          id: 'fb-admin-self',
          firebaseUid: 'fb-admin-self',
          name: 'Admin Atual',
          email: 'admin@hoster.com',
          role: 'ADMIN',
          createdAt: '2026-10-01T00:00:00.000Z',
        },
      ],
      bookings: [
        {
          id: 'bk-urgent',
          userId: 'u-guest',
          status: 'CONFIRMED',
          totalPrice: 980,
          checkIn: '2027-02-10T00:00:00.000Z',
          checkOut: '2027-02-12T00:00:00.000Z',
          guestFullName: 'Carlos Hóspede',
          guestEmail: 'carlos@hoster.com',
          guestDocument: '111.222.333-44',
        },
      ],
      hotels: [],
    })

    vi.mocked(updateUserRole).mockResolvedValueOnce({
      id: 'u-guest',
      firebaseUid: 'fb-guest',
      name: 'Carlos Hóspede',
      email: 'carlos@hoster.com',
      role: 'HOST',
      createdAt: '2026-10-01T00:00:00.000Z',
    })

    vi.mocked(cancelBookingByAdmin).mockResolvedValueOnce({
      id: 'bk-urgent',
      userId: 'u-guest',
      status: 'CANCELLED',
      totalPrice: 980,
      checkIn: '2027-02-10T00:00:00.000Z',
      checkOut: '2027-02-12T00:00:00.000Z',
      guestFullName: 'Carlos Hóspede',
      guestEmail: 'carlos@hoster.com',
      guestDocument: '111.222.333-44',
    })

    render(<AdminAuditPage />)

    const searchInput = screen.getByLabelText(/Buscar por ID, e-mail ou documento/i)
    await user.type(searchInput, 'teste')
    await user.click(screen.getByRole('button', { name: 'Buscar' }))

    // Alterar papel de Carlos Hóspede para HOST
    const guestRoleSelect = await screen.findByLabelText('Papel de Carlos Hóspede')
    await user.selectOptions(guestRoleSelect, 'HOST')
    const saveRoleButtons = screen.getAllByRole('button', { name: 'Alterar Papel' })
    await user.click(saveRoleButtons[0])

    await waitFor(() => {
      expect(updateUserRole).toHaveBeenCalledWith('u-guest', 'HOST')
    })

    // Auto-rebaixamento deve manter o botão desabilitado
    const adminRoleSelect = screen.getByLabelText('Papel de Admin Atual')
    await user.selectOptions(adminRoleSelect, 'GUEST')
    expect(saveRoleButtons[1]).toBeDisabled()

    // Cancelar reserva com motivo opcional
    await user.click(screen.getByRole('button', { name: 'Cancelar Reserva' }))
    expect(await screen.findByRole('dialog')).toBeInTheDocument()

    await user.type(screen.getByLabelText(/Motivo do cancelamento/i), 'Solicitação de suporte')
    await user.click(screen.getByRole('button', { name: 'Confirmar Cancelamento' }))

    await waitFor(() => {
      expect(cancelBookingByAdmin).toHaveBeenCalledWith('bk-urgent', 'Solicitação de suporte')
    })
    expect(await screen.findByText('CANCELLED')).toBeInTheDocument()
  })
})
