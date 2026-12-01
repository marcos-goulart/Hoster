export interface BookingState {
  id: string
  status?: string
  totalPrice: number
  roomPricePerNight?: number
  serviceFee?: number
  guestFullName?: string
  guests?: number
  guestsCount?: number
  checkIn: string
  checkOut: string
  nights?: number
  periodo?: string
  period?: string
  hotel?: {
    id?: string
    name?: string
    city?: string
    state?: string
    photos?: string[]
    address?: string
  }
  room?: {
    id?: string
    title?: string
    name?: string
    pricePerNight?: number
    price?: number
    hotel?: {
      id?: string
      name?: string
      city?: string
      state?: string
      photos?: string[]
      address?: string
    }
  }
}

export type PaymentMethod = 'pix' | 'card'
