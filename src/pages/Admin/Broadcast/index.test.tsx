import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import AdminBroadcastPage from './index'
import { sendBroadcastNotification } from '../../../services/admin'

vi.mock('../../../services/admin', () => ({
  sendBroadcastNotification: vi.fn(),
}))

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}))

describe('AdminBroadcastPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(sendBroadcastNotification).mockResolvedValue({
      id: 'notif-broadcast-1',
      title: 'Promoção de Inverno',
      message: 'Desconto de 20% em todas as reservas.',
      type: 'PROMOTION',
    })
  })

  it('deve validar campos obrigatórios, atualizar preview em tempo real e confirmar envio', async () => {
    const user = userEvent.setup()
    render(<AdminBroadcastPage />)

    await user.click(screen.getByRole('button', { name: /Preparar Transmissão/i }))
    expect(
      await screen.findByText('Informe um título com pelo menos 3 caracteres.'),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Informe uma mensagem com pelo menos 5 caracteres.'),
    ).toBeInTheDocument()

    await user.selectOptions(screen.getByLabelText('Tipo do Alerta'), 'PROMOTION')
    await user.type(screen.getByLabelText('Título'), 'Promoção de Inverno')
    await user.type(screen.getByLabelText('Mensagem'), 'Desconto de 20% em todas as reservas.')
    await user.click(screen.getByRole('button', { name: '/minhas-viagens' }))

    const preview = screen.getByTestId('broadcast-live-preview')
    expect(preview).toHaveTextContent('Promoção de Inverno')
    expect(preview).toHaveTextContent('Desconto de 20% em todas as reservas.')
    expect(preview).toHaveTextContent('Destino: /minhas-viagens')

    await user.click(screen.getByRole('button', { name: /Preparar Transmissão/i }))
    expect(await screen.findByRole('dialog')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Confirmar Disparo/i }))

    await waitFor(() => {
      expect(sendBroadcastNotification).toHaveBeenCalledWith({
        title: 'Promoção de Inverno',
        message: 'Desconto de 20% em todas as reservas.',
        type: 'PROMOTION',
        actionUrl: '/minhas-viagens',
      })
    })
  })
})
