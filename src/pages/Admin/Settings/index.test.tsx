import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import AdminSettingsPage from './index'
import { getAdminSettings, updateAdminSettings } from '../../../services/admin'
import { toast } from 'sonner'

vi.mock('../../../services/admin', () => ({
  getAdminSettings: vi.fn(),
  updateAdminSettings: vi.fn(),
}))

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}))

describe('AdminSettingsPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(getAdminSettings).mockResolvedValue({
      paymentTtlMinutes: 120,
      minCancellationHours: 24,
      serviceFeePercentage: 10,
    })
    vi.mocked(updateAdminSettings).mockResolvedValue({
      paymentTtlMinutes: 180,
      minCancellationHours: 48,
      serviceFeePercentage: 12,
      updatedAt: '2026-12-15T18:00:00.000Z',
    })
  })

  it('deve carregar valores iniciais, validar entradas inválidas e salvar alterações via PATCH', async () => {
    const user = userEvent.setup()
    render(<AdminSettingsPage />)

    const ttlInput = await screen.findByLabelText(/Tempo de Expiração de Pagamento/i)
    const cancelInput = screen.getByLabelText(/Antecedência Mínima para Cancelamento/i)
    const feeInput = screen.getByLabelText(/Taxa de Serviço da Plataforma/i)

    expect(ttlInput).toHaveValue(120)
    expect(cancelInput).toHaveValue(24)
    expect(feeInput).toHaveValue(10)

    const saveBtn = screen.getByRole('button', { name: /Salvar Configurações/i })
    expect(saveBtn).toBeDisabled()

    // Testa validação para valores inválidos (taxa > 100 e tempo <= 0)
    await user.clear(ttlInput)
    await user.type(ttlInput, '0')
    await user.clear(feeInput)
    await user.type(feeInput, '150')

    expect(saveBtn).toBeEnabled()
    await user.click(saveBtn)

    expect(
      await screen.findByText('O tempo de expiração deve ser de pelo menos 1 minuto.'),
    ).toBeInTheDocument()
    expect(screen.getByText('A taxa de serviço não pode exceder 100%.')).toBeInTheDocument()
    expect(updateAdminSettings).not.toHaveBeenCalled()

    // Corrige os valores e submete
    await user.clear(ttlInput)
    await user.type(ttlInput, '180')
    await user.clear(cancelInput)
    await user.type(cancelInput, '48')
    await user.clear(feeInput)
    await user.type(feeInput, '12')

    await user.click(saveBtn)

    await waitFor(() => {
      expect(updateAdminSettings).toHaveBeenCalledWith({
        paymentTtlMinutes: 180,
        minCancellationHours: 48,
        serviceFeePercentage: 12,
      })
    })

    expect(toast.success).toHaveBeenCalledWith('Configurações atualizadas com sucesso!')
    expect(await screen.findByTestId('settings-last-updated')).toBeInTheDocument()
  })
})
