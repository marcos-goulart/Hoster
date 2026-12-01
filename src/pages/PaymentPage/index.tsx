import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { FaLock, FaUserShield } from 'react-icons/fa'
import { toast } from 'sonner'
import { Navbar } from '../../components/NavBar'
import { Footer } from '../../components/Footer'
import { formatBRL } from '../../utils/checkoutUtils'
import { auth } from '../../services/firebase'
import { userService } from '../../services/userService'
import { triggerNotificationsRefresh } from '../../hooks/useNotifications'

import { BookingSummaryCard } from '../../components/BookingSummaryCard'
import { PixPaymentSection } from '../../components/PixPaymentSection'
import { CreditCardForm } from '../../components/CreditCardForm'
import { PaymentSuccessModal } from '../../components/PaymentSuccessModal'
import { usePaymentForm } from '../../hooks/usePaymentForm'

import type { BookingState } from './types'
import {
  Container,
  MainContent,
  GridContainer,
  PaymentCard,
  MethodSelector,
  LgpdNotice,
} from './styles'

export default function PaymentPage() {
  const { bookingId } = useParams<{ bookingId: string }>()
  const location = useLocation()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const initialBooking = (location.state as { booking?: BookingState } | null)?.booking ?? null
  const [booking, setBooking] = useState<BookingState | null>(initialBooking)
  const [isLoadingBooking, setIsLoadingBooking] = useState<boolean>(!initialBooking)

  const isPaymentCompletedRef = useRef(false)
  const reminderSentRef = useRef(false)
  const bookingStatusRef = useRef<string | undefined>(initialBooking?.status)
  const idTokenRef = useRef<string | null>(null)

  const {
    paymentMethod,
    setPaymentMethod,
    isProcessing,
    isPaid,
    timeLeft,
    qrCodeUrl,
    copiedPix,
    handleCopyPix,
    cardNumber,
    cardName,
    cardExpiry,
    cardCvc,
    installments,
    cardError,
    setCardName,
    setInstallments,
    handleCardNumberChange,
    handleExpiryChange,
    handleCvcChange,
    handleConfirmPayment,
  } = usePaymentForm({ bookingId })

  // Mantém ref de pagamento concluído sincronizada
  useEffect(() => {
    if (isPaid) {
      isPaymentCompletedRef.current = true
    }
  }, [isPaid])

  // Mantém o ID Token do Firebase em memória para uso síncrono no pagehide
  useEffect(() => {
    let active = true
    const currentUser = auth.currentUser
    if (currentUser) {
      void currentUser
        .getIdToken()
        .then((token) => {
          if (active) idTokenRef.current = token
        })
        .catch(() => {})
    }
    return () => {
      active = false
    }
  }, [])

  // Busca dados reais da reserva via GET /api/bookings/:id (fonte da verdade)
  useEffect(() => {
    if (!bookingId) {
      navigate('/minhas-viagens', { replace: true })
      return
    }

    let isMounted = true

    async function fetchBooking() {
      if (!initialBooking) {
        setIsLoadingBooking(true)
      }

      try {
        const fetched = await userService.getBookingById(bookingId!)
        if (!isMounted) return

        bookingStatusRef.current = fetched.status

        if (fetched.status === 'CONFIRMED') {
          isPaymentCompletedRef.current = true
          toast.info('Esta reserva já está paga e confirmada!')
          navigate('/minhas-viagens', { replace: true })
          return
        }

        if (fetched.status === 'CANCELLED' || fetched.status === 'COMPLETED') {
          isPaymentCompletedRef.current = true
          toast.error('Esta reserva não está mais disponível para pagamento.')
          navigate('/minhas-viagens', { replace: true })
          return
        }

        setBooking({
          id: fetched.id,
          status: fetched.status,
          totalPrice: fetched.totalPrice,
          roomPricePerNight: fetched.roomPricePerNight,
          serviceFee: fetched.serviceFee,
          guestFullName: fetched.guestFullName,
          guests: fetched.guests,
          guestsCount: fetched.guestsCount,
          checkIn: fetched.checkIn,
          checkOut: fetched.checkOut,
          nights: fetched.nights,
          period: fetched.period ?? undefined,
          hotel: fetched.hotel,
          room: fetched.room,
        })
      } catch {
        if (!isMounted) return
        isPaymentCompletedRef.current = true
        toast.error('Não foi possível localizar os dados desta reserva.')
        navigate('/minhas-viagens', { replace: true })
      } finally {
        if (isMounted) {
          setIsLoadingBooking(false)
        }
      }
    }

    void fetchBooking()

    return () => {
      isMounted = false
    }
  }, [bookingId, initialBooking, navigate])

  // Dispara lembrete de pagamento apenas ao abandonar a página (SPA unmount ou pagehide)
  useEffect(() => {
    if (!bookingId) return

    const canSendReminder = () => {
      const status = bookingStatusRef.current
      const isPending = !status || status === 'PENDING_PAYMENT' || status === 'PENDING'
      return !isPaymentCompletedRef.current && !reminderSentRef.current && isPending
    }

    const handlePageHide = () => {
      if (!canSendReminder()) return
      const token = idTokenRef.current
      if (!token) return

      reminderSentRef.current = true
      const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'
      void fetch(`${baseUrl}/bookings/${bookingId}/payment-reminder`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        keepalive: true,
      }).catch(() => {})
    }

    window.addEventListener('pagehide', handlePageHide)

    return () => {
      window.removeEventListener('pagehide', handlePageHide)
      if (canSendReminder()) {
        reminderSentRef.current = true
        void userService
          .sendPaymentReminder(bookingId)
          .then(() => {
            triggerNotificationsRefresh()
          })
          .catch(() => {})
      }
    }
  }, [bookingId])

  const nightsCount = booking?.nights || 1
  const serviceFee = booking?.serviceFee ?? 120.0
  const pricePerNight =
    booking?.roomPricePerNight ||
    booking?.room?.pricePerNight ||
    booking?.room?.price ||
    Math.max(0, ((booking?.totalPrice || 0) - serviceFee) / nightsCount)
  const totalPrice = booking?.totalPrice ?? pricePerNight * nightsCount + serviceFee

  const rawPeriodo = booking?.periodo || booking?.period || searchParams.get('periodo') || 'Manhã'
  const periodoDisplay = rawPeriodo.charAt(0).toUpperCase() + rawPeriodo.slice(1).toLowerCase()

  return (
    <Container>
      <Navbar />

      <MainContent>
        <div className="container">
          <h1 className="page-title">Finalize o seu Pagamento</h1>

          {isLoadingBooking || !booking ? (
            <div
              data-testid="payment-loading-skeleton"
              style={{ padding: '3rem 0', textAlign: 'center' }}
            >
              <p>Carregando detalhes da sua reserva...</p>
            </div>
          ) : (
            <GridContainer>
              <BookingSummaryCard
                booking={booking}
                bookingId={bookingId}
                periodoDisplay={periodoDisplay}
              />

              <PaymentCard>
                <MethodSelector>
                  <button
                    type="button"
                    className={paymentMethod === 'pix' ? 'active' : ''}
                    onClick={() => setPaymentMethod('pix')}
                  >
                    <span>⚡ PIX</span>
                    <small>Aprovação Instantânea</small>
                  </button>

                  <button
                    type="button"
                    className={paymentMethod === 'card' ? 'active' : ''}
                    onClick={() => setPaymentMethod('card')}
                  >
                    <span>💳 Cartão de Crédito</span>
                    <small>Até 12x no cartão</small>
                  </button>
                </MethodSelector>

                {paymentMethod === 'pix' ? (
                  <PixPaymentSection
                    timeLeft={timeLeft}
                    qrCodeUrl={qrCodeUrl}
                    copiedPix={copiedPix}
                    onCopyPix={handleCopyPix}
                  />
                ) : (
                  <CreditCardForm
                    cardNumber={cardNumber}
                    cardName={cardName}
                    cardExpiry={cardExpiry}
                    cardCvc={cardCvc}
                    installments={installments}
                    cardError={cardError}
                    totalPrice={totalPrice}
                    onCardNumberChange={handleCardNumberChange}
                    onCardNameChange={setCardName}
                    onExpiryChange={handleExpiryChange}
                    onCvcChange={handleCvcChange}
                    onInstallmentsChange={setInstallments}
                  />
                )}

                <button
                  type="button"
                  className="btn-submit-payment"
                  onClick={handleConfirmPayment}
                  disabled={isProcessing || isPaid}
                  style={{ pointerEvents: isProcessing || isPaid ? 'none' : 'auto' }}
                >
                  <FaLock style={{ marginRight: '0.5rem' }} />
                  {isProcessing
                    ? 'Processando Pagamento...'
                    : isPaid
                      ? 'Pagamento Confirmado!'
                      : `Confirmar Pagamento de ${formatBRL(totalPrice)}`}
                </button>

                <LgpdNotice>
                  <FaUserShield />
                  <span>
                    <strong>Não gravamos seus dados de cartão.</strong> Processamento em ambiente
                    criptografado e em conformidade com a LGPD.
                  </span>
                </LgpdNotice>
              </PaymentCard>
            </GridContainer>
          )}
        </div>
      </MainContent>

      {isPaid && <PaymentSuccessModal />}

      <Footer />
    </Container>
  )
}
