import { renderHook, act, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createElement, type ReactNode } from 'react'
import { useReservation } from './useReservation'
import api from '../services/api'
import { getHotelById } from '../services/hotels'
import { createMockApiHotel } from '../test/mocks/hosterApi'
import { mapApiHotelToFrontend } from '../services/hotels'

const mockNavigate = vi.fn()

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<Record<string, unknown>>('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

vi.mock('../services/api', () => ({
  default: {
    post: vi.fn(),
  },
}))

vi.mock('../services/hotels', async () => {
  const actual = await vi.importActual<Record<string, unknown>>('../services/hotels')
  return {
    ...actual,
    getHotelById: vi.fn(),
  }
})

describe('useReservation hook', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    const hotel = mapApiHotelToFrontend(
      createMockApiHotel({
        id: 'hotel-1',
        rooms: [
          {
            id: 'room-1',
            title: 'Suíte Master',
            capacity: 2,
            pricePerNight: 300,
            isAvailable: true,
          },
        ],
      }),
    )
    vi.mocked(getHotelById).mockResolvedValue(hotel)
  })

  function wrapper({ children }: { children: ReactNode }) {
    return createElement(
      MemoryRouter,
      { initialEntries: ['/pre-reserva/hotel-1?entrada=2027-07-10&saida=2027-07-14'] },
      createElement(
        Routes,
        null,
        createElement(Route, { path: '/pre-reserva/:hotelId', element: children }),
      ),
    )
  }

  it('deve carregar o hotel, calcular diárias corretamente e atualizar detalhes da estadia', async () => {
    const { result } = renderHook(() => useReservation(), { wrapper })

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.hotelDetail?.id).toBe('hotel-1')
    expect(result.current.selectedRoom?.id).toBe('room-1')
    expect(result.current.nightsCount).toBe(4)

    act(() => {
      result.current.handleUpdateStayDetails(5, 3, {
        checkIn: '2027-07-10',
        checkOut: '2027-07-15',
        period: 'Tarde',
      })
    })

    expect(result.current.nightsCount).toBe(5)
    expect(result.current.guestsCount).toBe(3)
    expect(result.current.periodo).toBe('Tarde')
  })

  it('deve submeter reserva com totalPrice calculado e redirecionar para /pagamento/:id', async () => {
    vi.mocked(api.post).mockResolvedValueOnce({
      data: { data: { id: 'booking-created-1' } },
    })

    const { result } = renderHook(() => useReservation(), { wrapper })

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    await act(async () => {
      await result.current.handleSubmitBooking({
        fullName: 'Ana Clara',
        email: 'ana@hoster.com',
        document: '123.456.789-00',
        phone: '(11) 99999-9999',
      })
    })

    // 4 noites * 300 + 120 taxa de serviço = 1320
    expect(api.post).toHaveBeenCalledWith(
      '/bookings',
      expect.objectContaining({
        hotelId: 'hotel-1',
        roomId: 'room-1',
        checkIn: '2027-07-10',
        checkOut: '2027-07-14',
        totalPrice: 1320,
        guestName: 'Ana Clara',
      }),
    )

    expect(mockNavigate).toHaveBeenCalledWith(
      '/pagamento/booking-created-1',
      expect.objectContaining({
        state: expect.objectContaining({
          booking: expect.objectContaining({
            id: 'booking-created-1',
            totalPrice: 1320,
          }),
        }),
      }),
    )
  })
})
