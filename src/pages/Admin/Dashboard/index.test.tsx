import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import writeXlsxFile from 'write-excel-file/browser'
import AdminDashboardPage from './index'
import { buildDashboardCsvContent } from './exportUtils'
import { getAdminDashboard, type AdminDashboardMetrics } from '../../../services/admin'

vi.mock('../../../services/admin', () => ({
  getAdminDashboard: vi.fn(),
}))

const mockToFile = vi.fn().mockResolvedValue(undefined)

vi.mock('write-excel-file/browser', () => ({
  default: vi.fn(() => ({ toFile: mockToFile })),
}))

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}))

describe('AdminDashboardPage', () => {
  const sampleMetrics: AdminDashboardMetrics = {
    totalHotels: 20,
    totalUsers: 145,
    averageRating: 4.8,
    totalReviews: 88,
    occupancy: {
      occupiedUnits: 12,
      totalUnits: 40,
      occupancyRate: 30,
    },
    revenue: {
      total: 48500,
      byStatus: {
        CONFIRMED: 48500,
        PENDING_PAYMENT: 6200,
        CANCELLED: 1900,
      },
      monthly: [
        { month: '2026-01', revenue: 3000 },
        { month: '2026-02', revenue: 4500 },
      ],
    },
  }

  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(getAdminDashboard).mockResolvedValue(sampleMetrics)
    if (!URL.createObjectURL) {
      Object.defineProperty(URL, 'createObjectURL', {
        writable: true,
        value: vi.fn(() => 'blob:mock-url'),
      })
    } else {
      vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:mock-url')
    }
    if (!URL.revokeObjectURL) {
      Object.defineProperty(URL, 'revokeObjectURL', {
        writable: true,
        value: vi.fn(),
      })
    } else {
      vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {})
    }
  })

  it('deve exibir KPIs, gráfico mensal e exportar relatórios CSV e XLSX', async () => {
    const user = userEvent.setup()
    render(<AdminDashboardPage />)

    expect(await screen.findByText('Hotéis Cadastrados')).toBeInTheDocument()
    expect(screen.getByText('20')).toBeInTheDocument()
    expect(screen.getByText('145')).toBeInTheDocument()
    expect(screen.getByText('4.8')).toBeInTheDocument()
    expect(screen.getByText('30%')).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: 'Gráfico de receita mensal dos últimos 12 meses' }),
    ).toBeInTheDocument()

    const csv = buildDashboardCsvContent(sampleMetrics)
    expect(csv.startsWith('\uFEFF')).toBe(true)
    expect(csv).toContain('Hotéis Cadastrados,20')
    expect(csv).toContain('2026-02,4500')

    await user.click(screen.getByRole('button', { name: /Exportar \.CSV/i }))
    expect(URL.createObjectURL).toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: /Exportar \.XLSX/i }))
    await waitFor(() => {
      expect(writeXlsxFile).toHaveBeenCalledWith(expect.any(Array))
      expect(mockToFile).toHaveBeenCalledWith('relatorio-executivo-hoster.xlsx')
    })
  })
})
