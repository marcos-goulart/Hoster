import type { Hotel } from '../../interfaces/Hotel'
import { HotelCard } from '../HotelCard'
import { HotelCardSkeleton } from '../Skeleton'
import { Main, PromotionsContainer, ViewAllButton, ViewAllWrapper } from './styles'

interface PromotionsProps {
  hotels: Hotel[]
  isLoading?: boolean
}

export function Promotions({ hotels, isLoading = false }: PromotionsProps) {
  return (
    <Main id="promocoes">
      <div className="container">
        <div className="title">
          <h2 className="text-reveal">Nossos hoteis e pousadas em promocões</h2>
        </div>
        <PromotionsContainer aria-busy={isLoading}>
          {isLoading
            ? Array.from({ length: 3 }, (_, idx) => (
                <HotelCardSkeleton key={`promotion-skeleton-${idx}`} />
              ))
            : hotels.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} hasDiscount className="card-reveal" />
              ))}
        </PromotionsContainer>
        <ViewAllWrapper>
          <ViewAllButton to="/hoteis/promocoes" className="card-reveal text-reveal">
            Visualizar Todos
          </ViewAllButton>
        </ViewAllWrapper>
      </div>
    </Main>
  )
}
