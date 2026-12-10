import { describe, it, expect, vi, beforeEach } from 'vitest'
import api from './api'
import {
  clearHotelsCache,
  getHotelById,
  getHotels,
  getHotelsByCategory,
  searchHotels,
} from './hotels'
import { createMockApiHotel } from '../test/mocks/hosterApi'

vi.mock('./api', () => ({
  default: {
    get: vi.fn(),
  },
}))

describe('hotels service', () => {
  beforeEach(() => {
    clearHotelsCache()
    vi.clearAllMocks()
  })

  it('getHotels - deve listar e mapear hotéis retornados pela API', async () => {
    const mockHotel = createMockApiHotel({
      id: 'h-1',
      name: 'Grand Resort Atlântico',
      ratingScore: 9.4,
    })

    vi.mocked(api.get).mockResolvedValueOnce({
      data: { success: true, data: [mockHotel] },
    })

    const hotels = await getHotels()

    expect(api.get).toHaveBeenCalledWith('/hotels')
    expect(hotels).toHaveLength(1)
    expect(hotels[0].id).toBe('h-1')
    expect(hotels[0].price).toBe(450)
    expect(hotels[0].featured).toBe(true)
  })

  it('getHotelsByCategory - deve filtrar hotéis em destaque e em promoção', async () => {
    const featuredHotel = createMockApiHotel({
      id: 'h-feat',
      name: 'Resort Luxo',
      ratingScore: 9.5,
    })
    const promoHotel = createMockApiHotel({
      id: 'h-promo',
      name: 'Pousada Aconchego',
      ratingScore: 8.0,
      rooms: [{ id: 'r-2', title: 'Standard', capacity: 2, pricePerNight: 280, isAvailable: true }],
    })

    vi.mocked(api.get).mockResolvedValueOnce({
      data: { success: true, data: [featuredHotel, promoHotel] },
    })

    const destaques = await getHotelsByCategory('destaques')
    expect(destaques.map((h) => h.id)).toEqual(['h-feat'])

    const promocoes = await getHotelsByCategory('promocoes')
    expect(promocoes.map((h) => h.id)).toEqual(['h-promo'])
  })

  it('searchHotels - deve enviar cidade e datas como parâmetros de busca', async () => {
    const rioHotel = createMockApiHotel({
      id: 'h-rio',
      name: 'Copacabana Suites',
      city: 'Rio de Janeiro',
    })

    vi.mocked(api.get).mockResolvedValueOnce({
      data: { success: true, data: [rioHotel] },
    })

    const result = await searchHotels({
      localizacao: 'Rio de Janeiro',
      checkIn: '2027-06-10',
      checkOut: '2027-06-15',
    })

    expect(api.get).toHaveBeenCalledWith('/hotels', {
      params: {
        city: 'Rio de Janeiro',
        checkIn: '2027-06-10',
        checkOut: '2027-06-15',
      },
    })
    expect(result).toHaveLength(1)
    expect(result[0].name).toBe('Copacabana Suites')
  })

  it('getHotelById - deve buscar detalhes do hotel pelo ID', async () => {
    const detailedHotel = createMockApiHotel({
      id: 'h-detail',
      name: 'Hotel Detalhe',
    })

    vi.mocked(api.get).mockResolvedValueOnce({
      data: { success: true, data: detailedHotel },
    })

    const hotel = await getHotelById('h-detail')

    expect(api.get).toHaveBeenCalledWith('/hotels/h-detail')
    expect(hotel).not.toBeNull()
    expect(hotel?.name).toBe('Hotel Detalhe')
  })

  it('deve utilizar fallbackHotels quando a API falhar em getHotels, getHotelById e searchHotels', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    vi.mocked(api.get).mockRejectedValue(new Error('API Offline'))

    const fallbackList = await getHotels()
    expect(fallbackList.length).toBeGreaterThan(0)

    const fallbackOne = await getHotelById(fallbackList[0].id)
    expect(fallbackOne?.id).toBe(fallbackList[0].id)

    const missingOne = await getHotelById('id-inexistente-xyz')
    expect(missingOne).toBeNull()

    const localFiltered = await searchHotels({
      localizacao: fallbackList[0].city,
      nome: fallbackList[0].name.slice(0, 6),
    })
    expect(localFiltered.some((h) => h.id === fallbackList[0].id)).toBe(true)

    vi.restoreAllMocks()
  })
})
