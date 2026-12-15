import { useCallback, useEffect, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { FaSave, FaUndo } from 'react-icons/fa'
import { toast } from 'sonner'
import { getAdminSettings, updateAdminSettings } from '../../../services/admin'
import { logger } from '../../../services/logger'
import { formatBRL } from '../../../utils/checkoutUtils'
import {
  ErrorBox,
  FormActions,
  SettingCard,
  SettingsForm,
  SettingsHeader,
  SkeletonBlock,
} from './styles'

const settingsSchema = z.object({
  paymentTtlMinutes: z
    .number({ error: 'Informe um número inteiro válido em minutos.' })
    .int('O tempo de expiração deve ser um número inteiro.')
    .min(1, 'O tempo de expiração deve ser de pelo menos 1 minuto.'),
  minCancellationHours: z
    .number({ error: 'Informe um número inteiro válido em horas.' })
    .int('A antecedência mínima deve ser um número inteiro.')
    .min(0, 'A antecedência mínima não pode ser negativa.'),
  serviceFeePercentage: z
    .number({ error: 'Informe um percentual numérico válido.' })
    .min(0, 'A taxa de serviço não pode ser negativa.')
    .max(100, 'A taxa de serviço não pode exceder 100%.'),
})

type SettingsFormValues = z.infer<typeof settingsSchema>

function formatMinutesPreview(minutes?: number): string {
  if (typeof minutes !== 'number' || Number.isNaN(minutes) || minutes < 0) return '—'
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return `${minutes} min = ${hours}h ${String(mins).padStart(2, '0')}m`
}

function formatHoursPreview(hours?: number): string {
  if (typeof hours !== 'number' || Number.isNaN(hours) || hours < 0) return '—'
  if (hours === 0) return 'Cancelamento livre a qualquer momento'
  const days = Math.floor(hours / 24)
  const remHours = hours % 24
  if (days > 0 && remHours === 0) {
    return `${hours}h = ${days} ${days === 1 ? 'dia' : 'dias'}`
  }
  if (days > 0) {
    return `${hours}h = ${days}d ${remHours}h`
  }
  return `${hours}h antes do check-in`
}

function formatFeePreview(percentage?: number): string {
  if (typeof percentage !== 'number' || Number.isNaN(percentage) || percentage < 0) return '—'
  const sampleAmount = (500 * percentage) / 100
  return `${percentage}% (${formatBRL(sampleAmount)} sobre R$ 500,00)`
}

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)
  const [lastUpdatedAt, setLastUpdatedAt] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      paymentTtlMinutes: 120,
      minCancellationHours: 24,
      serviceFeePercentage: 10,
    },
  })

  const watchedValues = useWatch({ control })

  const loadSettings = useCallback(async () => {
    try {
      setLoading(true)
      setLoadError(false)
      const data = await getAdminSettings()
      reset({
        paymentTtlMinutes: data.paymentTtlMinutes,
        minCancellationHours: data.minCancellationHours,
        serviceFeePercentage: data.serviceFeePercentage,
      })
      if (data.updatedAt) {
        setLastUpdatedAt(data.updatedAt)
      }
    } catch (error) {
      setLoadError(true)
      logger.error('Erro ao carregar configurações do sistema', error, {
        scope: 'AdminSettingsPage',
      })
    } finally {
      setLoading(false)
    }
  }, [reset])

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadSettings()
    }, 0)
    return () => clearTimeout(timer)
  }, [loadSettings])

  const onSubmit = async (values: SettingsFormValues) => {
    try {
      const updated = await updateAdminSettings(values)
      reset({
        paymentTtlMinutes: updated.paymentTtlMinutes,
        minCancellationHours: updated.minCancellationHours,
        serviceFeePercentage: updated.serviceFeePercentage,
      })
      setLastUpdatedAt(updated.updatedAt ?? new Date().toISOString())
      toast.success('Configurações atualizadas com sucesso!')
    } catch (error) {
      logger.error('Erro ao salvar configurações do sistema', error, {
        scope: 'AdminSettingsPage',
      })
      toast.error('Não foi possível salvar as configurações.')
    }
  }

  return (
    <div>
      <SettingsHeader>
        <div>
          <h1>Configurações do Sistema</h1>
          <p>Gerencie os parâmetros dinâmicos aplicados às regras de reserva e pagamento.</p>
        </div>

        {lastUpdatedAt && (
          <span className="meta-updated" data-testid="settings-last-updated">
            Última atualização: {new Date(lastUpdatedAt).toLocaleString('pt-BR')}
          </span>
        )}
      </SettingsHeader>

      {loading ? (
        <div data-testid="admin-settings-skeleton">
          <SkeletonBlock />
          <SkeletonBlock />
          <SkeletonBlock />
        </div>
      ) : loadError ? (
        <ErrorBox role="alert">
          <p>Não foi possível carregar as configurações atuais do sistema.</p>
          <button type="button" onClick={() => void loadSettings()}>
            Tentar novamente
          </button>
        </ErrorBox>
      ) : (
        <SettingsForm onSubmit={handleSubmit(onSubmit)} noValidate>
          <SettingCard>
            <div className="card-top">
              <label htmlFor="setting-payment-ttl">Tempo de Expiração de Pagamento (minutos)</label>
              <span className="preview-pill">
                {formatMinutesPreview(watchedValues.paymentTtlMinutes)}
              </span>
            </div>
            <p className="description">
              Define quanto tempo reservas com status PENDING_PAYMENT permanecem segurando o estoque
              do quarto antes do cancelamento automático.
            </p>
            <input
              id="setting-payment-ttl"
              type="number"
              min={1}
              step={1}
              {...register('paymentTtlMinutes', { valueAsNumber: true })}
            />
            {errors.paymentTtlMinutes && (
              <span className="error-text">{errors.paymentTtlMinutes.message}</span>
            )}
          </SettingCard>

          <SettingCard>
            <div className="card-top">
              <label htmlFor="setting-min-cancel">
                Antecedência Mínima para Cancelamento (horas)
              </label>
              <span className="preview-pill">
                {formatHoursPreview(watchedValues.minCancellationHours)}
              </span>
            </div>
            <p className="description">
              Prazo mínimo antes do horário de check-in para que o hóspede possa cancelar uma
              reserva diretamente pelo painel Minhas Viagens.
            </p>
            <input
              id="setting-min-cancel"
              type="number"
              min={0}
              step={1}
              {...register('minCancellationHours', { valueAsNumber: true })}
            />
            {errors.minCancellationHours && (
              <span className="error-text">{errors.minCancellationHours.message}</span>
            )}
          </SettingCard>

          <SettingCard>
            <div className="card-top">
              <label htmlFor="setting-service-fee">Taxa de Serviço da Plataforma (%)</label>
              <span className="preview-pill">
                {formatFeePreview(watchedValues.serviceFeePercentage)}
              </span>
            </div>
            <p className="description">
              Percentual aplicado sobre o valor das diárias no cálculo do resumo de reserva e
              faturamento da Hoster.
            </p>
            <input
              id="setting-service-fee"
              type="number"
              min={0}
              max={100}
              step="0.5"
              {...register('serviceFeePercentage', { valueAsNumber: true })}
            />
            {errors.serviceFeePercentage && (
              <span className="error-text">{errors.serviceFeePercentage.message}</span>
            )}
          </SettingCard>

          <FormActions>
            <button type="submit" className="btn-save" disabled={!isDirty || isSubmitting}>
              <FaSave aria-hidden="true" />
              {isSubmitting ? 'Salvando...' : 'Salvar Configurações'}
            </button>
            <button
              type="button"
              className="btn-reset"
              disabled={!isDirty || isSubmitting}
              onClick={() => reset()}
            >
              <FaUndo aria-hidden="true" />
              Descartar alterações
            </button>
          </FormActions>
        </SettingsForm>
      )}
    </div>
  )
}
