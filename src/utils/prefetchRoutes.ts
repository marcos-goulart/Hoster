let reservationPrefetchPromise: Promise<unknown> | null = null

export function prefetchReservationPage(): void {
  if (!reservationPrefetchPromise) {
    reservationPrefetchPromise = import('../pages/Reservation').catch(() => {
      reservationPrefetchPromise = null
    })
  }
}
