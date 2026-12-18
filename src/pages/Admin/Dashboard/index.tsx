import { useEffect, useState } from 'react'
import { FaDownload, FaFileExcel } from 'react-icons/fa'
import { toast } from 'sonner'
import writeXlsxFile from 'write-excel-file/browser'
import { getAdminDashboard, type AdminDashboardMetrics } from '../../../services/admin'
import { logger } from '../../../services/logger'
import { formatBRL } from '../../../utils/checkoutUtils'
import { buildDashboardCsvContent } from './exportUtils'
import {
  ChartContainer,
  DashboardHeader,
  ExportActions,
  ExportButton,
  KpiCard,
  KpiGrid,
  RevenueSection,
  SkeletonCard,
  StatusBreakdown,
  StatusPill,
} from './styles'

export default function AdminDashboardPage() {
  const [metrics, setMetrics] = useState<AdminDashboardMetrics | null>(null)
  const [loading, setLoading] = useState(true)
  const [exporting, setExporting] = useState(false)

  useEffect(() => {
    let active = true

    async function load() {
      try {
        setLoading(true)
        const data = await getAdminDashboard()
        if (active) {
          setMetrics(data)
        }
      } catch (error) {
        logger.error('Erro ao carregar métricas administrativas', error, {
          scope: 'AdminDashboardPage',
        })
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    void load()
    return () => {
      active = false
    }
  }, [])

  const handleExportCsv = () => {
    if (!metrics) return
    const csvContent = buildDashboardCsvContent(metrics)
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'relatorio-executivo-hoster.csv'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    toast.success('Relatório CSV exportado com sucesso!')
  }

  const handleExportXlsx = async () => {
    if (!metrics || exporting) return
    try {
      setExporting(true)
      const rows = [
        [
          { value: 'Indicador', fontWeight: 'bold' as const },
          { value: 'Valor', fontWeight: 'bold' as const },
        ],
        [{ value: 'Hotéis Cadastrados' }, { value: metrics.totalHotels }],
        [{ value: 'Clientes Ativos' }, { value: metrics.totalUsers }],
        [{ value: 'Média de Avaliações' }, { value: metrics.averageRating }],
        [{ value: 'Taxa de Ocupação (%)' }, { value: metrics.occupancy.occupancyRate }],
        [{ value: 'Receita Total Confirmada (BRL)' }, { value: metrics.revenue.total }],
        [{ value: 'Receita Pendente (BRL)' }, { value: metrics.revenue.byStatus.PENDING_PAYMENT }],
        [{ value: 'Receita Cancelada (BRL)' }, { value: metrics.revenue.byStatus.CANCELLED }],
        [{ value: '' }, { value: '' }],
        [
          { value: 'Mês', fontWeight: 'bold' as const },
          { value: 'Receita Mensal (BRL)', fontWeight: 'bold' as const },
        ],
        ...metrics.revenue.monthly.map((item) => [{ value: item.month }, { value: item.revenue }]),
      ]

      await writeXlsxFile(rows).toFile('relatorio-executivo-hoster.xlsx')
      toast.success('Relatório XLSX exportado com sucesso!')
    } catch (error) {
      logger.error('Erro ao exportar XLSX', error, { scope: 'AdminDashboardPage' })
      toast.error('Não foi possível exportar a planilha XLSX.')
    } finally {
      setExporting(false)
    }
  }

  const monthlyData = metrics?.revenue.monthly ?? []
  const maxMonthlyRevenue = Math.max(1, ...monthlyData.map((m) => m.revenue))

  return (
    <div>
      <DashboardHeader>
        <div>
          <h1>Dashboard Executivo</h1>
          <p>Visão consolidada de ocupação, receita e desempenho da rede Hoster.</p>
        </div>

        <ExportActions>
          <ExportButton type="button" onClick={handleExportCsv} disabled={loading || !metrics}>
            <FaDownload aria-hidden="true" />
            Exportar .CSV
          </ExportButton>
          <ExportButton
            type="button"
            $variant="primary"
            onClick={() => void handleExportXlsx()}
            disabled={loading || !metrics || exporting}
          >
            <FaFileExcel aria-hidden="true" />
            Exportar .XLSX
          </ExportButton>
        </ExportActions>
      </DashboardHeader>

      {loading ? (
        <KpiGrid data-testid="admin-dashboard-skeleton">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </KpiGrid>
      ) : metrics ? (
        <>
          <KpiGrid>
            <KpiCard>
              <span className="kpi-label">Hotéis Cadastrados</span>
              <p className="kpi-value">{metrics.totalHotels}</p>
              <span className="kpi-sub">Propriedades ativas na plataforma</span>
            </KpiCard>

            <KpiCard>
              <span className="kpi-label">Clientes Ativos</span>
              <p className="kpi-value">{metrics.totalUsers}</p>
              <span className="kpi-sub">Contas sincronizadas</span>
            </KpiCard>

            <KpiCard>
              <span className="kpi-label">Média de Avaliações</span>
              <p className="kpi-value">{metrics.averageRating.toFixed(1)}</p>
              <span className="kpi-sub">{metrics.totalReviews} avaliações registradas</span>
            </KpiCard>

            <KpiCard>
              <span className="kpi-label">Taxa de Ocupação Atual</span>
              <p className="kpi-value">{metrics.occupancy.occupancyRate}%</p>
              <span className="kpi-sub">
                {metrics.occupancy.occupiedUnits} de {metrics.occupancy.totalUnits} unidades
              </span>
            </KpiCard>
          </KpiGrid>

          <RevenueSection>
            <div className="section-top">
              <div>
                <h2>Receita Consolidada</h2>
                <p>Comparativo dos últimos 12 meses e distribuição por status</p>
              </div>
              <span className="total-revenue">{formatBRL(metrics.revenue.total)}</span>
            </div>

            <StatusBreakdown>
              <StatusPill $tone="confirmed">
                <span className="status-title">CONFIRMED</span>
                <strong>{formatBRL(metrics.revenue.byStatus.CONFIRMED)}</strong>
              </StatusPill>
              <StatusPill $tone="pending">
                <span className="status-title">PENDING_PAYMENT</span>
                <strong>{formatBRL(metrics.revenue.byStatus.PENDING_PAYMENT)}</strong>
              </StatusPill>
              <StatusPill $tone="cancelled">
                <span className="status-title">CANCELLED</span>
                <strong>{formatBRL(metrics.revenue.byStatus.CANCELLED)}</strong>
              </StatusPill>
            </StatusBreakdown>

            <ChartContainer>
              <svg
                viewBox="0 0 720 220"
                role="img"
                aria-label="Gráfico de receita mensal dos últimos 12 meses"
              >
                {monthlyData.map((point, index) => {
                  const barWidth = 36
                  const gap = 20
                  const x = 24 + index * (barWidth + gap)
                  const maxBarHeight = 140
                  const barHeight = Math.max(
                    4,
                    Math.round((point.revenue / maxMonthlyRevenue) * maxBarHeight),
                  )
                  const y = 170 - barHeight

                  return (
                    <g key={point.month}>
                      <rect
                        x={x}
                        y={y}
                        width={barWidth}
                        height={barHeight}
                        rx={6}
                        fill="var(--admin-accent, #8C5A3C)"
                      />
                      <text
                        x={x + barWidth / 2}
                        y={192}
                        textAnchor="middle"
                        fontSize="10"
                        fill="var(--admin-text-muted, #5C4033)"
                      >
                        {point.month.slice(2)}
                      </text>
                      <title>{`${point.month}: ${formatBRL(point.revenue)}`}</title>
                    </g>
                  )
                })}
              </svg>
            </ChartContainer>
          </RevenueSection>
        </>
      ) : (
        <p>Não foi possível carregar os indicadores do dashboard.</p>
      )}
    </div>
  )
}
