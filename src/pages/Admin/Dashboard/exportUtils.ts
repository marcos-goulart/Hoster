import type { AdminDashboardMetrics } from '../../../services/admin'

function escapeCsvCell(value: string | number): string {
  const str = String(value)
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

export function buildDashboardCsvContent(metrics: AdminDashboardMetrics): string {
  const lines: string[] = [
    'Indicador,Valor',
    `Hotéis Cadastrados,${metrics.totalHotels}`,
    `Clientes Ativos,${metrics.totalUsers}`,
    `Média de Avaliações,${metrics.averageRating}`,
    `Total de Avaliações,${metrics.totalReviews}`,
    `Taxa de Ocupação (%),${metrics.occupancy.occupancyRate}`,
    `Unidades Ocupadas,${metrics.occupancy.occupiedUnits}`,
    `Total de Unidades,${metrics.occupancy.totalUnits}`,
    `Receita Confirmada (BRL),${metrics.revenue.byStatus.CONFIRMED}`,
    `Receita Pendente (BRL),${metrics.revenue.byStatus.PENDING_PAYMENT}`,
    `Receita Cancelada (BRL),${metrics.revenue.byStatus.CANCELLED}`,
    '',
    'Mês,Receita Mensal (BRL)',
    ...metrics.revenue.monthly.map(
      (item) => `${escapeCsvCell(item.month)},${escapeCsvCell(item.revenue)}`,
    ),
  ]

  return `\uFEFF${lines.join('\n')}`
}
