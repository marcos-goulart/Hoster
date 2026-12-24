import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import AdminApprovalsPage from './index'
import * as adminService from '../../../services/admin'

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}))

const mockPendingHotels: adminService.PendingHotel[] = [
  {
    id: 'hotel-pend-1',
    name: 'Pousada Mirante da Serra',
    description: 'Vista panorâmica e café artesanal.',
    address: 'Estrada da Serra, 500',
    city: 'Campos do Jordão',
    state: 'SP',
    photos: ['https://images.unsplash.com/photo-1566073771259-6a8506099945'],
    amenities: ['Wi-Fi', 'Café da manhã'],
    status: 'PENDING_APPROVAL',
    rejectionReason: null,
    createdAt: '2026-12-20T12:00:00.000Z',
    owner: {
      id: 'owner-1',
      name: 'Carlos Anfitrião',
      email: 'carlos@pousada.com',
    },
    rooms: [
      {
        id: 'room-1',
        title: 'Suíte Luxo',
        pricePerNight: 520,
        capacity: 2,
        totalUnits: 4,
      },
    ],
  },
  {
    id: 'hotel-pend-2',
    name: 'Hotel Beira Mar',
    description: 'Pé na areia.',
    address: 'Av. Atlântica, 100',
    city: 'Búzios',
    state: 'RJ',
    photos: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b'],
    amenities: ['Piscina'],
    status: 'PENDING_APPROVAL',
    rejectionReason: null,
    createdAt: '2026-12-21T12:00:00.000Z',
    owner: {
      id: 'owner-2',
      name: 'Mariana Host',
      email: 'mariana@beiramar.com',
    },
    rooms: [
      {
        id: 'room-2',
        title: 'Quarto Frente Mar',
        pricePerNight: 780,
        capacity: 3,
        totalUnits: 2,
      },
    ],
  },
]

describe('AdminApprovalsPage', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('deve listar hotéis pendentes e aprovar um hotel removendo-o da lista', async () => {
    const user = userEvent.setup()
    vi.spyOn(adminService, 'getPendingHotels').mockResolvedValueOnce(mockPendingHotels)
    const updateSpy = vi.spyOn(adminService, 'updateHotelStatusByAdmin').mockResolvedValueOnce({
      ...mockPendingHotels[0],
      status: 'APPROVED',
    })

    render(<AdminApprovalsPage />)

    expect(await screen.findByText('Pousada Mirante da Serra')).toBeInTheDocument()
    expect(screen.getByText(/Carlos Anfitrião/i)).toBeInTheDocument()
    expect(screen.getByText(/Suíte Luxo/i)).toBeInTheDocument()
    expect(screen.getByText('2 pendente(s)')).toBeInTheDocument()

    const approveButtons = screen.getAllByRole('button', { name: 'Aprovar' })
    await user.click(approveButtons[0])

    await waitFor(() => {
      expect(updateSpy).toHaveBeenCalledWith('hotel-pend-1', 'APPROVED')
    })

    await waitFor(() => {
      expect(screen.queryByText('Pousada Mirante da Serra')).not.toBeInTheDocument()
      expect(screen.getByText('1 pendente(s)')).toBeInTheDocument()
    })
  })

  it('deve abrir modal de rejeição, enviar motivo e remover hotel da lista', async () => {
    const user = userEvent.setup()
    vi.spyOn(adminService, 'getPendingHotels').mockResolvedValueOnce([mockPendingHotels[1]])
    const updateSpy = vi.spyOn(adminService, 'updateHotelStatusByAdmin').mockResolvedValueOnce({
      ...mockPendingHotels[1],
      status: 'REJECTED',
      rejectionReason: 'Fotos desfocadas',
    })

    render(<AdminApprovalsPage />)

    expect(await screen.findByText('Hotel Beira Mar')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Rejeitar' }))

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    const textarea = screen.getByPlaceholderText(/Fotos em baixa resolução/i)
    await user.type(textarea, 'Fotos desfocadas')

    await user.click(screen.getByRole('button', { name: 'Confirmar Rejeição' }))

    await waitFor(() => {
      expect(updateSpy).toHaveBeenCalledWith('hotel-pend-2', 'REJECTED', 'Fotos desfocadas')
    })

    await waitFor(() => {
      expect(screen.getByText('Nenhum hotel aguardando aprovação')).toBeInTheDocument()
      expect(screen.getByText('0 pendente(s)')).toBeInTheDocument()
    })
  })
})
