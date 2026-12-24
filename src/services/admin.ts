import api from './api'

export interface MonthlyRevenuePoint {
  month: string
  revenue: number
}

export interface AdminDashboardMetrics {
  totalHotels: number
  totalUsers: number
  averageRating: number
  totalReviews: number
  occupancy: {
    occupiedUnits: number
    totalUnits: number
    occupancyRate: number
  }
  revenue: {
    total: number
    byStatus: {
      CONFIRMED: number
      PENDING_PAYMENT: number
      CANCELLED: number
    }
    monthly: MonthlyRevenuePoint[]
  }
}

export type BroadcastNotificationType =
  | 'SYSTEM_ANNOUNCEMENT'
  | 'PROMOTION'
  | 'BOOKING_CREATED'
  | 'BOOKING_CONFIRMED'
  | 'BOOKING_CANCELLED'
  | 'CHECKIN_REMINDER'
  | 'QUESTION_ANSWERED'

export interface BroadcastNotificationPayload {
  title: string
  message: string
  type: BroadcastNotificationType
  actionUrl?: string | null
  metadata?: Record<string, unknown> | null
}

export interface AdminSystemSettings {
  paymentTtlMinutes: number
  minCancellationHours: number
  serviceFeePercentage: number
  updatedAt?: string
}

export interface AdminAuditUser {
  id: string
  firebaseUid: string
  name: string
  email: string
  role: string
  document?: string | null
  phone?: string | null
  createdAt: string
}

export interface AdminAuditBooking {
  id: string
  userId: string
  status: string
  totalPrice: number
  checkIn: string
  checkOut: string
  guestFullName: string
  guestEmail: string
  guestDocument: string
  period?: string | null
  room?: {
    id: string
    title: string
    hotel?: {
      id: string
      name: string
      city: string
      state: string
    }
  }
}

export interface AdminAuditHotel {
  id: string
  name: string
  city: string
  state: string
  ratingScore: number
  reviewCount: number
  roomsCount?: number
}

export interface PendingHotelRoom {
  id: string
  title: string
  subtitle?: string | null
  pricePerNight: number
  capacity: number
  totalUnits: number
}

export interface PendingHotel {
  id: string
  name: string
  description?: string | null
  address: string
  city: string
  state: string
  photos: string[]
  amenities: string[]
  status: 'PENDING_APPROVAL' | 'APPROVED' | 'REJECTED' | 'PAUSED'
  rejectionReason?: string | null
  createdAt: string
  owner?: {
    id: string
    name: string
    email: string
  } | null
  rooms: PendingHotelRoom[]
}

export interface AdminAuditResponse {
  query: string
  users: AdminAuditUser[]
  bookings: AdminAuditBooking[]
  hotels: AdminAuditHotel[]
}

export async function getAdminDashboard(): Promise<AdminDashboardMetrics> {
  const { data } = await api.get<{ success: boolean; data: AdminDashboardMetrics }>(
    '/admin/dashboard',
  )
  return data.data
}

export async function sendBroadcastNotification(
  payload: BroadcastNotificationPayload,
): Promise<{ id: string; title: string; message: string; type: string }> {
  const { data } = await api.post<{
    success: boolean
    data: { id: string; title: string; message: string; type: string }
  }>('/notifications/broadcast', payload)
  return data.data
}

export async function getAdminSettings(): Promise<AdminSystemSettings> {
  const { data } = await api.get<{ success: boolean; data: AdminSystemSettings }>('/admin/settings')
  return data.data
}

export async function updateAdminSettings(
  payload: Partial<AdminSystemSettings>,
): Promise<AdminSystemSettings> {
  const { data } = await api.patch<{ success: boolean; data: AdminSystemSettings }>(
    '/admin/settings',
    payload,
  )
  return data.data
}

export async function searchAdminAudit(query: string): Promise<AdminAuditResponse> {
  const { data } = await api.get<{ success: boolean; data: AdminAuditResponse }>('/admin/audit', {
    params: { q: query },
  })
  return data.data
}

export async function updateUserRole(
  userId: string,
  role: 'GUEST' | 'HOST' | 'ADMIN',
): Promise<AdminAuditUser> {
  const { data } = await api.patch<{ success: boolean; data: AdminAuditUser }>(
    `/admin/users/${userId}/role`,
    { role },
  )
  return data.data
}

export async function cancelBookingByAdmin(
  bookingId: string,
  reason?: string,
): Promise<AdminAuditBooking> {
  const { data } = await api.post<{ success: boolean; data: AdminAuditBooking }>(
    `/admin/bookings/${bookingId}/cancel`,
    reason ? { reason } : {},
  )
  return data.data
}

export async function getPendingHotels(): Promise<PendingHotel[]> {
  const { data } = await api.get<{ success: boolean; count: number; data: PendingHotel[] }>(
    '/admin/hotels/pending',
  )
  return data.data
}

export async function updateHotelStatusByAdmin(
  hotelId: string,
  status: 'APPROVED' | 'REJECTED' | 'PAUSED',
  rejectionReason?: string,
): Promise<PendingHotel> {
  const { data } = await api.patch<{ success: boolean; data: PendingHotel }>(
    `/admin/hotels/${hotelId}/status`,
    {
      status,
      ...(rejectionReason ? { rejectionReason } : {}),
    },
  )
  return data.data
}
