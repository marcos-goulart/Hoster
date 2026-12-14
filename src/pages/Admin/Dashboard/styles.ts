import styled, { keyframes } from 'styled-components'

const shimmer = keyframes`
  0% { opacity: 0.55; }
  50% { opacity: 0.9; }
  100% { opacity: 0.55; }
`

export const DashboardHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 28px;

  h1 {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: 1.9rem;
    color: #2c1e16;
    margin: 0 0 6px;
  }

  p {
    margin: 0;
    color: #736964;
    font-size: 0.95rem;
  }
`

export const ExportActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`

export const ExportButton = styled.button<{ $variant?: 'primary' | 'secondary' }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 10px;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid ${({ $variant }) => ($variant === 'primary' ? '#8c5a3c' : '#e8e2db')};
  background: ${({ $variant }) => ($variant === 'primary' ? '#8c5a3c' : '#ffffff')};
  color: ${({ $variant }) => ($variant === 'primary' ? '#ffffff' : '#2c1e16')};
  transition: opacity 0.2s ease;

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`

export const KpiGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
  margin-bottom: 28px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`

export const KpiCard = styled.div`
  background: #ffffff;
  border: 1px solid #e8e2db;
  border-radius: 14px;
  padding: 20px;
  box-shadow: 0 6px 20px rgba(44, 30, 22, 0.04);

  .kpi-label {
    font-size: 0.82rem;
    font-weight: 600;
    color: #736964;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    margin-bottom: 8px;
    display: block;
  }

  .kpi-value {
    font-size: 1.75rem;
    font-weight: 700;
    color: #2c1e16;
    margin: 0 0 6px;
  }

  .kpi-sub {
    font-size: 0.84rem;
    color: #5c4033;
  }
`

export const SkeletonCard = styled.div`
  height: 116px;
  border-radius: 14px;
  background: #efe9e2;
  animation: ${shimmer} 1.4s ease-in-out infinite;
`

export const RevenueSection = styled.section`
  background: #ffffff;
  border: 1px solid #e8e2db;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 6px 20px rgba(44, 30, 22, 0.04);

  .section-top {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    margin-bottom: 20px;
  }

  h2 {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: 1.35rem;
    margin: 0 0 4px;
    color: #2c1e16;
  }

  .total-revenue {
    font-size: 1.5rem;
    font-weight: 700;
    color: #2d7d46;
  }
`

export const StatusBreakdown = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 24px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`

export const StatusPill = styled.div<{ $tone: 'confirmed' | 'pending' | 'cancelled' }>`
  padding: 14px 16px;
  border-radius: 12px;
  background: ${({ $tone }) =>
    $tone === 'confirmed' ? '#edf7f0' : $tone === 'pending' ? '#fdf6ea' : '#fdecec'};
  border: 1px solid
    ${({ $tone }) =>
      $tone === 'confirmed' ? '#cbe8d4' : $tone === 'pending' ? '#f3dfc0' : '#f7cbcb'};

  .status-title {
    display: block;
    font-size: 0.78rem;
    font-weight: 700;
    color: #5c4033;
    margin-bottom: 4px;
  }

  strong {
    font-size: 1.1rem;
    color: #2c1e16;
  }
`

export const ChartContainer = styled.div`
  width: 100%;
  overflow-x: auto;

  svg {
    width: 100%;
    min-width: 560px;
    height: auto;
    display: block;
  }
`
