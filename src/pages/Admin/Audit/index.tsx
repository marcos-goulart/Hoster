import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { FaSearch } from 'react-icons/fa'
import { toast } from 'sonner'
import { useAuth } from '../../../hooks/useAuth'
import {
  cancelBookingByAdmin,
  searchAdminAudit,
  updateUserRole,
  type AdminAuditBooking,
  type AdminAuditResponse,
  type AdminAuditUser,
} from '../../../services/admin'
import { logger } from '../../../services/logger'
import { formatBRL } from '../../../utils/checkoutUtils'
import {
  AuditCard,
  AuditHeader,
  CancelModalBox,
  CancelModalOverlay,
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
type UserRoleOption = 'GUEST' | 'HOST' | 'ADMIN'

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
  const { user: currentUser } = useAuth()
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTab, setActiveTab] = useState<AuditTab>('ALL')
  const [results, setResults] = useState<AdminAuditResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const [roleDrafts, setRoleDrafts] = useState<Record<string, UserRoleOption>>({})
  const [updatingUserId, setUpdatingUserId] = useState<string | null>(null)

  const [bookingToCancel, setBookingToCancel] = useState<AdminAuditBooking | null>(null)
  const [cancelReason, setCancelReason] = useState('')
  const [isCancellingBooking, setIsCancellingBooking] = useState(false)

  const executeSearch = useCallback(async (term: string) => {
    const trimmed = term.trim()
    if (!trimmed) return

    try {
      setLoading(true)
      setError(false)
      const data = await searchAdminAudit(trimmed)
      setResults(data)
      const nextDrafts: Record<string, UserRoleOption> = {}
      for (const u of data.users) {
        nextDrafts[u.id] = (u.role as UserRoleOption) || 'GUEST'
      }
      setRoleDrafts(nextDrafts)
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

  const handleUpdateRole = async (targetUser: AdminAuditUser) => {
    const nextRole = roleDrafts[targetUser.id] || (targetUser.role as UserRoleOption)
    const isSelf =
      Boolean(currentUser?.uid) &&
      (targetUser.id === currentUser?.uid || targetUser.firebaseUid === currentUser?.uid)

    if (isSelf && nextRole !== 'ADMIN') {
      toast.error('Você não pode rebaixar sua própria conta administrativa.')
      return
    }

    try {
      setUpdatingUserId(targetUser.id)
      const updated = await updateUserRole(targetUser.id, nextRole)
      setResults((prev) =>
        prev
          ? {
              ...prev,
              users: prev.users.map((u) =>
                u.id === targetUser.id ? { ...u, role: updated.role } : u,
              ),
            }
          : prev,
      )
      toast.success(`Papel de ${targetUser.name} alterado para ${updated.role}.`)
    } catch (err) {
      logger.error('Erro ao atualizar papel do usuário', err, {
        scope: 'AdminAuditPage',
        targetUserId: targetUser.id,
      })
      toast.error('Não foi possível alterar o papel do usuário.')
    } finally {
      setUpdatingUserId(null)
    }
  }

  const handleConfirmCancelBooking = async () => {
    if (!bookingToCancel || isCancellingBooking) return

    try {
      setIsCancellingBooking(true)
      const trimmedReason = cancelReason.trim() || undefined
      const updated = await cancelBookingByAdmin(bookingToCancel.id, trimmedReason)
      setResults((prev) =>
        prev
          ? {
              ...prev,
              bookings: prev.bookings.map((b) =>
                b.id === bookingToCancel.id ? { ...b, status: updated.status } : b,
              ),
            }
          : prev,
      )
      toast.success('Reserva cancelada administrativamente com sucesso.')
      setBookingToCancel(null)
      setCancelReason('')
    } catch (err) {
      logger.error('Erro ao cancelar reserva administrativamente', err, {
        scope: 'AdminAuditPage',
        bookingId: bookingToCancel.id,
      })
      toast.error('Não foi possível cancelar a reserva.')
    } finally {
      setIsCancellingBooking(false)
    }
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
                {results.bookings.map((booking) => {
                  const canAdminCancel =
                    booking.status === 'PENDING_PAYMENT' ||
                    booking.status === 'PENDING' ||
                    booking.status === 'CONFIRMED'

                  return (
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

                      {canAdminCancel && (
                        <div className="card-actions">
                          <button
                            type="button"
                            className="btn-danger"
                            onClick={() => {
                              setBookingToCancel(booking)
                              setCancelReason('')
                            }}
                          >
                            Cancelar Reserva
                          </button>
                        </div>
                      )}
                    </AuditCard>
                  )
                })}
              </ResultsGrid>
            </SectionBlock>
          )}

          {(activeTab === 'ALL' || activeTab === 'USERS') && usersCount > 0 && (
            <SectionBlock>
              <h2>Usuários ({usersCount})</h2>
              <ResultsGrid>
                {results.users.map((user) => {
                  const selectedRole = roleDrafts[user.id] || (user.role as UserRoleOption)
                  const isSelf =
                    Boolean(currentUser?.uid) &&
                    (user.id === currentUser?.uid || user.firebaseUid === currentUser?.uid)
                  const isUnchanged = selectedRole === user.role
                  const isSelfDemote = isSelf && selectedRole !== 'ADMIN'

                  return (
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
                        <span>
                          Cadastro: {new Date(user.createdAt).toLocaleDateString('pt-BR')}
                        </span>
                      </div>

                      <div className="card-actions">
                        <select
                          className="role-select"
                          aria-label={`Papel de ${user.name}`}
                          value={selectedRole}
                          disabled={updatingUserId === user.id}
                          onChange={(e) =>
                            setRoleDrafts((prev) => ({
                              ...prev,
                              [user.id]: e.target.value as UserRoleOption,
                            }))
                          }
                        >
                          <option value="GUEST">GUEST</option>
                          <option value="HOST">HOST</option>
                          <option value="ADMIN">ADMIN</option>
                        </select>

                        <button
                          type="button"
                          className="btn-action"
                          disabled={updatingUserId === user.id || isUnchanged || isSelfDemote}
                          onClick={() => void handleUpdateRole(user)}
                        >
                          {updatingUserId === user.id ? 'Salvando...' : 'Alterar Papel'}
                        </button>

                        {isSelf && (
                          <span className="self-note">Sua conta atual não pode ser rebaixada.</span>
                        )}
                      </div>
                    </AuditCard>
                  )
                })}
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

      {bookingToCancel && (
        <CancelModalOverlay onClick={() => !isCancellingBooking && setBookingToCancel(null)}>
          <CancelModalBox
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-cancel-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="admin-cancel-modal-title">Cancelar Reserva Administrativamente</h2>
            <p>
              Você está prestes a cancelar a reserva <strong>#{bookingToCancel.id}</strong> de{' '}
              <strong>{bookingToCancel.guestFullName}</strong>. O hóspede receberá uma notificação
              automática.
            </p>
            <label htmlFor="admin-cancel-reason">Motivo do cancelamento (opcional)</label>
            <textarea
              id="admin-cancel-reason"
              maxLength={500}
              placeholder="Ex: Solicitação de suporte prioritário..."
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
            />
            <div className="actions">
              <button
                type="button"
                className="btn-cancel"
                disabled={isCancellingBooking}
                onClick={() => setBookingToCancel(null)}
              >
                Voltar
              </button>
              <button
                type="button"
                className="btn-confirm-danger"
                disabled={isCancellingBooking}
                onClick={() => void handleConfirmCancelBooking()}
              >
                {isCancellingBooking ? 'Cancelando...' : 'Confirmar Cancelamento'}
              </button>
            </div>
          </CancelModalBox>
        </CancelModalOverlay>
      )}
    </div>
  )
}
