import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { FaBell, FaPaperPlane } from 'react-icons/fa'
import { toast } from 'sonner'
import { sendBroadcastNotification } from '../../../services/admin'
import { logger } from '../../../services/logger'
import {
  BroadcastGrid,
  BroadcastHeader,
  ConfirmBox,
  ConfirmOverlay,
  FormCard,
  PreviewCard,
} from './styles'

const broadcastSchema = z.object({
  title: z.string().trim().min(3, 'Informe um título com pelo menos 3 caracteres.'),
  message: z.string().trim().min(5, 'Informe uma mensagem com pelo menos 5 caracteres.'),
  type: z.enum(['SYSTEM_ANNOUNCEMENT', 'PROMOTION', 'CHECKIN_REMINDER']),
  actionUrl: z.string().trim().optional(),
})

type BroadcastFormValues = z.infer<typeof broadcastSchema>

const QUICK_ROUTES = ['/', '/busca', '/minhas-viagens']

const TYPE_LABELS: Record<BroadcastFormValues['type'], string> = {
  SYSTEM_ANNOUNCEMENT: 'Comunicado',
  PROMOTION: 'Promoção',
  CHECKIN_REMINDER: 'Lembrete',
}

export default function AdminBroadcastPage() {
  const [pendingPayload, setPendingPayload] = useState<BroadcastFormValues | null>(null)
  const [isSending, setIsSending] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    control,
    formState: { errors },
  } = useForm<BroadcastFormValues>({
    resolver: zodResolver(broadcastSchema),
    defaultValues: {
      title: '',
      message: '',
      type: 'SYSTEM_ANNOUNCEMENT',
      actionUrl: '',
    },
  })

  const watchedValues = useWatch({ control })

  const onValidSubmit = (values: BroadcastFormValues) => {
    setPendingPayload(values)
  }

  const handleConfirmSend = async () => {
    if (!pendingPayload || isSending) return
    try {
      setIsSending(true)
      await sendBroadcastNotification({
        title: pendingPayload.title,
        message: pendingPayload.message,
        type: pendingPayload.type,
        actionUrl: pendingPayload.actionUrl || null,
      })
      toast.success('Alerta enviado para todos os usuários com sucesso!')
      setPendingPayload(null)
      reset()
    } catch (error) {
      logger.error('Erro ao enviar notificação global', error, { scope: 'AdminBroadcastPage' })
    } finally {
      setIsSending(false)
    }
  }

  const currentType = watchedValues.type ?? 'SYSTEM_ANNOUNCEMENT'

  return (
    <div>
      <BroadcastHeader>
        <h1>Central de Transmissão (Broadcast)</h1>
        <p>Envie alertas globais em tempo real para o sino de notificações de todos os hóspedes.</p>
      </BroadcastHeader>

      <BroadcastGrid>
        <FormCard onSubmit={handleSubmit(onValidSubmit)} noValidate>
          <div className="field-group">
            <label htmlFor="broadcast-type">Tipo do Alerta</label>
            <select id="broadcast-type" {...register('type')}>
              <option value="SYSTEM_ANNOUNCEMENT">Comunicado do Sistema</option>
              <option value="PROMOTION">Promoção / Cupom</option>
              <option value="CHECKIN_REMINDER">Lembrete Geral</option>
            </select>
          </div>

          <div className="field-group">
            <label htmlFor="broadcast-title">Título</label>
            <input
              id="broadcast-title"
              type="text"
              placeholder="Ex: Cupom de Verão com 15% OFF"
              {...register('title')}
            />
            {errors.title && <span className="error-text">{errors.title.message}</span>}
          </div>

          <div className="field-group">
            <label htmlFor="broadcast-message">Mensagem</label>
            <textarea
              id="broadcast-message"
              placeholder="Descreva o comunicado que será exibido para os hóspedes..."
              {...register('message')}
            />
            {errors.message && <span className="error-text">{errors.message.message}</span>}
          </div>

          <div className="field-group">
            <label htmlFor="broadcast-action-url">Link de Ação (opcional)</label>
            <input
              id="broadcast-action-url"
              type="text"
              placeholder="/minhas-viagens"
              {...register('actionUrl')}
            />
            <div className="suggestions">
              {QUICK_ROUTES.map((route) => (
                <button
                  key={route}
                  type="button"
                  className="suggestion-chip"
                  onClick={() => setValue('actionUrl', route, { shouldDirty: true })}
                >
                  {route}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="submit-btn">
            <FaPaperPlane aria-hidden="true" />
            Preparar Transmissão
          </button>
        </FormCard>

        <PreviewCard data-testid="broadcast-live-preview">
          <p className="preview-title">Preview no Sino do Hóspede</p>
          <div className="bell-mockup">
            <div className="bell-icon">
              <FaBell aria-hidden="true" />
            </div>
            <div className="bell-body">
              <div className="bell-meta">
                <span className="type-pill">{TYPE_LABELS[currentType]}</span>
                <span className="time-label">Agora mesmo</span>
              </div>
              <h3>{watchedValues.title?.trim() || 'Título da notificação'}</h3>
              <p>
                {watchedValues.message?.trim() ||
                  'A mensagem do alerta aparecerá aqui em tempo real.'}
              </p>
              {watchedValues.actionUrl?.trim() && (
                <span className="action-link">Destino: {watchedValues.actionUrl}</span>
              )}
            </div>
          </div>
        </PreviewCard>
      </BroadcastGrid>

      {pendingPayload && (
        <ConfirmOverlay onClick={() => !isSending && setPendingPayload(null)}>
          <ConfirmBox
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-broadcast-title"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="confirm-broadcast-title">Confirmar Transmissão Global</h2>
            <p>
              Esta notificação (<strong>{pendingPayload.title}</strong>) será enviada imediatamente
              para todos os usuários da plataforma. Deseja continuar?
            </p>
            <div className="actions">
              <button
                type="button"
                className="btn-cancel"
                disabled={isSending}
                onClick={() => setPendingPayload(null)}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="btn-confirm"
                disabled={isSending}
                onClick={() => void handleConfirmSend()}
              >
                {isSending ? 'Enviando...' : 'Confirmar Disparo'}
              </button>
            </div>
          </ConfirmBox>
        </ConfirmOverlay>
      )}
    </div>
  )
}
