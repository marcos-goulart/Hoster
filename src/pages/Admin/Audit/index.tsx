import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { FaSearch } from 'react-icons/fa'
import { searchAdminAudit, type AdminAuditResponse } from '../../../services/admin'
import { logger } from '../../../services/logger'
import { formatBRL } from '../../../utils/checkoutUtils'
import {
  AuditCard,
  AuditHeader,
  FilterTab,
  ResultsGrid,
  SearchBarForm,
  SectionBlock,
  SkeletonCard,
  StateCard,
  StatusBadge,
  TabsRow,
} from './styles'

type AuditTab = 'ALL' | 'BOOKINGS' | 'USERS' | 'HOTELS'

function getBookingTone(status: string): 'green' | 'amber' | 'red' | 'neutral' {
  if (status === 'CONFIRMED' || status === 'COMPLETED') return 'green'
  if (status === 'PENDING_PAYMENT' || status === 'PENDING') return 'amber'
  if (status === 'CANCELLED') return 'red'
  return 'neutral'
}

function getRoleTone(role: string): 'green' | 'amber' | 'red' | 'neutral' {
  if (role === 'ADMIN') return 'red'
  if (role === 'HOST') return 'amber'
  return 'neutral'
}

export default function AdminAuditPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTab, setActiveTab] = useState<AuditTab>('ALL')
  const [results, setResults] = useState<AdminAuditResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const executeSearch = useCallback(async (term: string) => {
    const trimmed = term.trim()
    if (!trimmed) return

    try {
      setLoading(true)
      setError(false)
      const data = await searchAdminAudit(trimmed)
      setResults(data)
    } catch (err) {
      setError(true)
      logger.error('Erro ao executar auditoria unificada', err, {
        scope: 'AdminAuditPage',
        query: trimmed,
      })
    } finally {
      setLoading(false)
    }
  }, [])

  // Busca rápida automática com debounce quando >= 2 caracteres
  useEffect(() => {
    const trimmed = searchTerm.trim()
    if (trimmed.length < 2) return

    debounceTimerRef.current = setTimeout(() => {
      void executeSearch(trimmed)
    }, 350)

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
    }
  }, [searchTerm, executeSearch])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current)
    }
    void executeSearch(searchTerm)
  }

  const bookingsCount = results?.bookings.length ?? 0
  const usersCount = results?.users.length ?? 0
  const hotelsCount = results?.hotels.length ?? 0
  const totalCount = bookingsCount + usersCount + hotelsCount

  return (
    <div>
      <AuditHeader>
        <h1>Auditoria Operacional</h1>
        <p>
          Consulte rapidamente reservas, usuários e hotéis por ID, e-mail ou documento
          (CPF/Passaporte).
        </p>
      </AuditHeader>

      <SearchBarForm onSubmit={handleSubmit}>
        <div className="input-wrap">
          <FaSearch aria-hidden="true" />
          <input
            type="search"
            aria-label="Buscar por ID, e-mail ou documento"
            placeholder="Digite ID, e-mail, nome ou CPF/Passaporte..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button type="submit" disabled={loading || searchTerm.trim().length === 0}>
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </SearchBarForm>

      {loading ? (
        <div data-testid="admin-audit-skeleton">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : error ? (
        <StateCard $isError role="alert">
          <h2>Erro ao consultar auditoria</h2>
          <p>Não foi possível conectar com o servidor. Verifique sua rede e tente novamente.</p>
          <button type="button" onClick={() => void executeSearch(searchTerm)}>
            Tentar novamente
          </button>
        </StateCard>
      ) : results === null ? (
        <StateCard>
          <h2>Pronto para auditar</h2>
          <p>
            Digite ao menos 2 caracteres para busca rápida ou informe um identificador completo e
            clique em Buscar.
          </p>
        </StateCard>
      ) : totalCount === 0 ? (
        <StateCard>
          <h2>Nenhum registro encontrado</h2>
          <p>Nenhum registro encontrado para o termo pesquisado.</p>
        </StateCard>
      ) : (
        <>
          <TabsRow role="tablist" aria-label="Filtrar resultados de auditoria">
            <FilterTab
              type="button"
              role="tab"
              aria-selected={activeTab === 'ALL'}
              $active={activeTab === 'ALL'}
              onClick={() => setActiveTab('ALL')}
            >
              Todos ({totalCount})
            </FilterTab>
            <FilterTab
              type="button"
              role="tab"
              aria-selected={activeTab === 'BOOKINGS'}
              $active={activeTab === 'BOOKINGS'}
              onClick={() => setActiveTab('BOOKINGS')}
            >
              Reservas ({bookingsCount})
            </FilterTab>
            <FilterTab
              type="button"
              role="tab"
              aria-selected={activeTab === 'USERS'}
              $active={activeTab === 'USERS'}
              onClick={() => setActiveTab('USERS')}
            >
              Usuários ({usersCount})
            </FilterTab>
            <FilterTab
              type="button"
              role="tab"
              aria-selected={activeTab === 'HOTELS'}
              $active={activeTab === 'HOTELS'}
              onClick={() => setActiveTab('HOTELS')}
            >
              Hotéis ({hotelsCount})
            </FilterTab>
          </TabsRow>

          {(activeTab === 'ALL' || activeTab === 'BOOKINGS') && bookingsCount > 0 && (
            <SectionBlock>
              <h2>Reservas ({bookingsCount})</h2>
              <ResultsGrid>
                {results.bookings.map((booking) => (
                  <AuditCard key={booking.id}>
                    <div className="card-header">
                      <div>
                        <span className="card-title">{booking.guestFullName}</span>{' '}
                        <span className="card-id">#{booking.id}</span>
                      </div>
                      <StatusBadge $tone={getBookingTone(booking.status)}>
                        {booking.status}
                      </StatusBadge>
                    </div>
                    <div className="card-meta">
                      <span>E-mail: {booking.guestEmail}</span>
                      <span>Doc: {booking.guestDocument}</span>
                      <span>Hotel: {booking.room?.hotel?.name || '—'}</span>
                      <span>Quarto: {booking.room?.title || '—'}</span>
                      <span>
                        Estadia: {new Date(booking.checkIn).toLocaleDateString('pt-BR')} até{' '}
                        {new Date(booking.checkOut).toLocaleDateString('pt-BR')}
                      </span>
                      {booking.period && <span>Período: {booking.period}</span>}
                      <span className="price-strong">{formatBRL(booking.totalPrice)}</span>
                    </div>
                  </AuditCard>
                ))}
              </ResultsGrid>
            </SectionBlock>
          )}

          {(activeTab === 'ALL' || activeTab === 'USERS') && usersCount > 0 && (
            <SectionBlock>
              <h2>Usuários ({usersCount})</h2>
              <ResultsGrid>
                {results.users.map((user) => (
                  <AuditCard key={user.id}>
                    <div className="card-header">
                      <div>
                        <span className="card-title">{user.name}</span>{' '}
                        <span className="card-id">UID: {user.firebaseUid || user.id}</span>
                      </div>
                      <StatusBadge $tone={getRoleTone(user.role)}>{user.role}</StatusBadge>
                    </div>
                    <div className="card-meta">
                      <span>E-mail: {user.email}</span>
                      {user.document && <span>Doc: {user.document}</span>}
                      <span>Cadastro: {new Date(user.createdAt).toLocaleDateString('pt-BR')}</span>
                    </div>
                  </AuditCard>
                ))}
              </ResultsGrid>
            </SectionBlock>
          )}

          {(activeTab === 'ALL' || activeTab === 'HOTELS') && hotelsCount > 0 && (
            <SectionBlock>
              <h2>Hotéis ({hotelsCount})</h2>
              <ResultsGrid>
                {results.hotels.map((hotel) => (
                  <AuditCard key={hotel.id}>
                    <div className="card-header">
                      <div>
                        <span className="card-title">{hotel.name}</span>{' '}
                        <span className="card-id">#{hotel.id}</span>
                      </div>
                      <StatusBadge $tone="neutral">
                        {hotel.city}/{hotel.state}
                      </StatusBadge>
                    </div>
                    <div className="card-meta">
                      <span>Nota média: {hotel.ratingScore.toFixed(1)}</span>
                      <span>Avaliações: {hotel.reviewCount}</span>
                      {hotel.roomsCount !== undefined && <span>Quartos: {hotel.roomsCount}</span>}
                    </div>
                  </AuditCard>
                ))}
              </ResultsGrid>
            </SectionBlock>
          )}
        </>
      )}
    </div>
  )
}
