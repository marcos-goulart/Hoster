import styled from 'styled-components'
import { SkeletonPulse } from './styles'

const HotelSkeletonWrapper = styled.div`
  background: #ffffff;
  border: 1px solid #e8e2db;
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
`

const HotelSkeletonBody = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`

export function HotelCardSkeleton() {
  return (
    <HotelSkeletonWrapper aria-hidden="true">
      <SkeletonPulse $height="200px" $radius="0" />
      <HotelSkeletonBody>
        <SkeletonPulse $width="75%" $height="20px" />
        <SkeletonPulse $width="50%" $height="14px" />
        <SkeletonPulse $width="40%" $height="22px" />
      </HotelSkeletonBody>
    </HotelSkeletonWrapper>
  )
}

const BookingSkeletonWrapper = styled.div`
  background: #ffffff;
  border: 1px solid #e8e2db;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`

const BookingSkeletonRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  flex-wrap: wrap;
`

const BookingSkeletonCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  min-width: 200px;
`

export function BookingCardSkeleton() {
  return (
    <BookingSkeletonWrapper aria-hidden="true">
      <BookingSkeletonRow>
        <BookingSkeletonCol>
          <SkeletonPulse $width="60%" $height="22px" />
          <SkeletonPulse $width="40%" $height="14px" />
          <SkeletonPulse $width="48%" $height="14px" />
        </BookingSkeletonCol>
        <div
          style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end' }}
        >
          <SkeletonPulse $width="110px" $height="24px" />
          <SkeletonPulse $width="130px" $height="24px" $radius="999px" />
        </div>
      </BookingSkeletonRow>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
        <SkeletonPulse $width="120px" $height="36px" $radius="10px" />
        <SkeletonPulse $width="140px" $height="36px" $radius="10px" />
      </div>
    </BookingSkeletonWrapper>
  )
}

const PaymentSkeletonGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr);
  gap: 24px;
  margin-top: 24px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`

const PaymentSkeletonCard = styled.div`
  background: #ffffff;
  border: 1px solid #e8e2db;
  border-radius: 16px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`

export function PaymentPageSkeleton() {
  return (
    <PaymentSkeletonGrid
      data-testid="payment-loading-skeleton"
      aria-busy="true"
      aria-label="Carregando detalhes da reserva"
    >
      <PaymentSkeletonCard>
        <SkeletonPulse $height="160px" $radius="12px" />
        <SkeletonPulse $width="70%" $height="22px" />
        <SkeletonPulse $width="55%" $height="16px" />
        <SkeletonPulse $width="100%" $height="48px" />
      </PaymentSkeletonCard>
      <PaymentSkeletonCard>
        <div style={{ display: 'flex', gap: '12px' }}>
          <SkeletonPulse $height="56px" $radius="10px" />
          <SkeletonPulse $height="56px" $radius="10px" />
        </div>
        <SkeletonPulse $height="220px" $radius="12px" />
        <SkeletonPulse $height="48px" $radius="10px" />
      </PaymentSkeletonCard>
    </PaymentSkeletonGrid>
  )
}
