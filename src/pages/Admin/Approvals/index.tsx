import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { SkeletonPulse } from '../../../components/Skeleton/styles'
import {
  getPendingHotels,
  updateHotelStatusByAdmin,
  type PendingHotel,
} from '../../../services/admin'
import {
  ApprovalsWrapper,
  EmptyBox,
  ModalBackdrop,
  ModalCard,
  PageHeader,
  PendingCard,
  PendingList,
} from './styles'

export default function AdminApprovalsPage() {
  const [hotels, setHotels] = useState<PendingHotel[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [processingId, setProcessingId] = useState<string | null>(null)
  const [rejectTarget, setRejectTarget] = useState<PendingHotel | null>(null)
  const [rejectionReason, setRejectionReason] = useState('')

  useEffect(() => {
    let cancelled = false

    async function loadPending() {
      try {
        const data = await getPendingHotels()
        if (!cancelled) {
          setHotels(data)
          setError(false)
        }
      } catch {
        if (!cancelled) {
          setError(true)
          toast.error('Erro ao carregar hotéis pendentes de aprovação.')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    void loadPending()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!rejectTarget) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setRejectTarget(null)
        setRejectionReason('')
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [rejectTarget])

  const handleApprove = async (hotel: PendingHotel) => {
    setProcessingId(hotel.id)
    try {
      await updateHotelStatusByAdmin(hotel.id, 'APPROVED')
      setHotels((prev) => prev.filter((h) => h.id !== hotel.id))
      toast.success(`"${hotel.name}" foi aprovado e publicado na plataforma!`)
    } catch {
      toast.error('Não foi possível aprovar o hotel.')
    } finally {
      setProcessingId(null)
    }
  }

  const handleConfirmReject = async () => {
    if (!rejectTarget) return
    setProcessingId(rejectTarget.id)
    try {
      const trimmedReason = rejectionReason.trim()
      await updateHotelStatusByAdmin(rejectTarget.id, 'REJECTED', trimmedReason || undefined)
      setHotels((prev) => prev.filter((h) => h.id !== rejectTarget.id))
      toast.success(`Cadastro de "${rejectTarget.name}" rejeitado.`)
      setRejectTarget(null)
      setRejectionReason('')
    } catch {
      toast.error('Não foi possível rejeitar o hotel.')
    } finally {
      setProcessingId(null)
    }
  }

  return (
    <ApprovalsWrapper>
      <PageHeader>
        <div>
          <h1>Aprovações de Hotéis</h1>
          <p>Revise novos estabelecimentos cadastrados por anfitriões antes da publicação.</p>
        </div>
        <span className="pending-count">{hotels.length} pendente(s)</span>
      </PageHeader>

      {loading ? (
        <PendingList aria-busy="true">
          {[1, 2].map((item) => (
            <SkeletonPulse key={item} $height="200px" $radius="14px" />
          ))}
        </PendingList>
      ) : error ? (
        <EmptyBox>
          <h2>Não foi possível carregar as aprovações</h2>
          <p>Tente recarregar a página para consultar os hotéis pendentes.</p>
        </EmptyBox>
      ) : hotels.length === 0 ? (
        <EmptyBox>
          <h2>Nenhum hotel aguardando aprovação</h2>
          <p>Todos os cadastros enviados por anfitriões já foram analisados.</p>
        </EmptyBox>
      ) : (
        <PendingList>
          {hotels.map((hotel) => {
            const isProcessing = processingId === hotel.id

            return (
              <PendingCard key={hotel.id}>
                <div className="media-column">
                  {hotel.photos[0] && (
                    <img className="main-photo" src={hotel.photos[0]} alt={hotel.name} />
                  )}
                  {hotel.photos.length > 1 && (
                    <div className="thumb-row">
                      {hotel.photos.slice(1, 5).map((photo, idx) => (
                        <img key={photo} src={photo} alt={`${hotel.name} foto ${idx + 2}`} />
                      ))}
                    </div>
                  )}
                </div>

                <div className="content-column">
                  <div className="card-header">
                    <h2>{hotel.name}</h2>
                    <span className="status-pill">Pendente</span>
                  </div>

                  <p className="meta-line">
                    {hotel.city}, {hotel.state} • {hotel.address}
                  </p>

                  {hotel.description && <p className="meta-line">{hotel.description}</p>}

                  {hotel.owner && (
                    <div className="owner-box">
                      <strong>Anfitrião:</strong> {hotel.owner.name} ({hotel.owner.email})
                    </div>
                  )}

                  <div className="rooms-list">
                    {hotel.rooms.map((room) => (
                      <span key={room.id} className="room-chip">
                        {room.title} • R$ {room.pricePerNight.toFixed(2)}/noite ({room.totalUnits}{' '}
                        unid., {room.capacity} hósp.)
                      </span>
                    ))}
                  </div>

                  <div className="actions-row">
                    <button
                      type="button"
                      className="reject-btn"
                      disabled={isProcessing}
                      onClick={() => {
                        setRejectTarget(hotel)
                        setRejectionReason('')
                      }}
                    >
                      Rejeitar
                    </button>
                    <button
                      type="button"
                      className="approve-btn"
                      disabled={isProcessing}
                      onClick={() => void handleApprove(hotel)}
                    >
                      {isProcessing ? 'Processando...' : 'Aprovar'}
                    </button>
                  </div>
                </div>
              </PendingCard>
            )
          })}
        </PendingList>
      )}

      {rejectTarget && (
        <ModalBackdrop
          onClick={() => {
            setRejectTarget(null)
            setRejectionReason('')
          }}
        >
          <ModalCard
            role="dialog"
            aria-modal="true"
            aria-labelledby="reject-hotel-title"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="reject-hotel-title">Rejeitar "{rejectTarget.name}"</h2>
            <p>
              Informe um motivo opcional para orientar o anfitrião sobre os ajustes necessários.
            </p>

            <textarea
              placeholder="Ex.: Fotos em baixa resolução ou descrição incompleta..."
              maxLength={500}
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
            />

            <div className="modal-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setRejectTarget(null)
                  setRejectionReason('')
                }}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="confirm-reject-btn"
                disabled={processingId === rejectTarget.id}
                onClick={() => void handleConfirmReject()}
              >
                Confirmar Rejeição
              </button>
            </div>
          </ModalCard>
        </ModalBackdrop>
      )}
    </ApprovalsWrapper>
  )
}
