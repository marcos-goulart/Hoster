import type { ApiHotelResponse } from '../../services/hotels'
import type { BookingRecord } from '../../services/userService'

export function createMockApiHotel(overrides: Partial<ApiHotelResponse> = {}): ApiHotelResponse {
  return {
    id: 'hotel-mock-1',
    name: 'Hotel Vista Atlântica',
    city: 'Rio de Janeiro',
    state: 'RJ',
    address: 'Av. Atlântica, 1500',
    description: 'Hotel boutique frente ao mar com café da manhã incluso.',
    about: 'Estrutura completa para descanso e trabalho.',
    ratingScore: 9.2,
    reviewCount: 120,
    photos: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200'],
    amenities: ['Wi-Fi', 'Piscina', 'Café da manhã'],
    rooms: [
      {
        id: 'room-mock-1',
        title: 'Suíte Deluxe Vista Mar',
        capacity: 2,
        pricePerNight: 450,
        isAvailable: true,
      },
    ],
    reviews: [],
    questions: [],
    ...overrides,
  }
}

export function createMockBookingRecord(overrides: Partial<BookingRecord> = {}): BookingRecord {
  return {
    id: 'booking-mock-1',
    userId: 'mock-user-123',
    roomId: 'room-mock-1',
    checkIn: '2027-05-10T00:00:00.000Z',
    checkOut: '2027-05-13T00:00:00.000Z',
    nights: 3,
    guestsCount: 2,
    guests: 2,
    roomPricePerNight: 450,
    serviceFee: 120,
    totalPrice: 1470,
    status: 'CONFIRMED',
    period: 'Manhã',
    guestFullName: 'Ana Clara Silva',
    guestEmail: 'hospede@hoster.com.br',
    guestDocument: '123.456.789-00',
    guestPhone: '(11) 99999-9999',
    createdAt: new Date().toISOString(),
    hotel: {
      id: 'hotel-mock-1',
      name: 'Hotel Vista Atlântica',
      city: 'Rio de Janeiro',
      state: 'RJ',
      address: 'Av. Atlântica, 1500',
      photos: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200'],
    },
    room: {
      id: 'room-mock-1',
      title: 'Suíte Deluxe Vista Mar',
      pricePerNight: 450,
      capacity: 2,
    },
    ...overrides,
  }
}
