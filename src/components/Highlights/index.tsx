import type { Hotel } from '../../interfaces/Hotel'
import { HotelCard } from '../HotelCard'
import { HotelCardSkeleton } from '../Skeleton'
import { Main, HotelsContainer, ViewAllButton, ViewAllWrapper } from './styles'

interface HighlightsProps {
  hotels: Hotel[]
  isLoading?: boolean
}

export function Highlights({ hotels, isLoading = false }: HighlightsProps) {
  return (
    <Main id="destaques">
      <div className="container">
        <h2 className="text-reveal">Hoteis e pousadas em destaque</h2>
        <HotelsContainer aria-busy={isLoading}>
          {isLoading
            ? Array.from({ length: 3 }, (_, idx) => (
                <HotelCardSkeleton key={`highlight-skeleton-${idx}`} />
              ))
            : hotels.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} className="card-reveal" />
              ))}
        </HotelsContainer>
        <ViewAllWrapper className="card-reveal">
          <ViewAllButton to="/hoteis/destaques" className="card-reveal">
            Visualizar Todos
          </ViewAllButton>
        </ViewAllWrapper>
      </div>
    </Main>
  )
}
