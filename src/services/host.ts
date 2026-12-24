import api from './api'

export type HotelStatus = 'PENDING_APPROVAL' | 'APPROVED' | 'REJECTED' | 'PAUSED'

export interface HostRoomInput {
  title: string
  subtitle?: string
  pricePerNight: number
  capacity: number
  totalUnits: number
  tags?: string[]
}

export interface CreateHostHotelPayload {
  name: string
  description?: string
  about?: string
  address: string
  city: string
  state: string
  mapEmbedUrl?: string
  photos: string[]
  amenities: string[]
  rooms: HostRoomInput[]
}

export interface HostHotelRoom {
  id: string
  hotelId: string
  title: string
  subtitle?: string | null
  pricePerNight: number
  capacity: number
  totalUnits: number
  isAvailable: boolean
  tags: string[]
}

export interface HostHotel {
  id: string
  name: string
  description?: string | null
  about?: string | null
  address: string
  city: string
  state: string
  photos: string[]
  amenities: string[]
  status: HotelStatus
  ownerId?: string | null
  rejectionReason?: string | null
  price?: number
  rooms: HostHotelRoom[]
  createdAt: string
  updatedAt: string
}

export async function createHostHotel(payload: CreateHostHotelPayload): Promise<HostHotel> {
  const { data } = await api.post<{ success: boolean; data: HostHotel }>('/host/hotels', payload)
  return data.data
}

export async function getMyHostHotels(): Promise<HostHotel[]> {
  const { data } = await api.get<{ success: boolean; count: number; data: HostHotel[] }>(
    '/host/hotels',
  )
  return data.data
}
