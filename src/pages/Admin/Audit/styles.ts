import styled, { keyframes } from 'styled-components'

const shimmer = keyframes`
  0% { opacity: 0.55; }
  50% { opacity: 0.9; }
  100% { opacity: 0.55; }
`

export const AuditHeader = styled.div`
  margin-bottom: 24px;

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

export const SearchBarForm = styled.form`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 24px;

  .input-wrap {
    flex: 1;
    min-width: 240px;
    position: relative;
    display: flex;
    align-items: center;

    svg {
      position: absolute;
      left: 14px;
      color: #736964;
    }

    input {
      width: 100%;
      padding: 12px 14px 12px 40px;
      border-radius: 10px;
      border: 1px solid #d2c8bf;
      background: #ffffff;
      font-family: inherit;
      font-size: 0.95rem;
      color: #2c1e16;

      &:focus {
        outline: none;
        border-color: #8c5a3c;
      }
    }
  }

  button {
    padding: 12px 22px;
    border-radius: 10px;
    border: none;
    background: #8c5a3c;
    color: #ffffff;
    font-weight: 600;
    font-size: 0.94rem;
    cursor: pointer;

    &:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }
  }
`

export const TabsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
`

export const FilterTab = styled.button<{ $active: boolean }>`
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid ${({ $active }) => ($active ? '#8c5a3c' : '#e8e2db')};
  background: ${({ $active }) => ($active ? '#8c5a3c' : '#ffffff')};
  color: ${({ $active }) => ($active ? '#ffffff' : '#5c4033')};
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
`

export const StateCard = styled.div<{ $isError?: boolean }>`
  background: ${({ $isError }) => ($isError ? '#fdecec' : '#ffffff')};
  border: 1px solid ${({ $isError }) => ($isError ? '#f7cbcb' : '#e8e2db')};
  border-radius: 14px;
  padding: 32px 24px;
  text-align: center;
  color: #5c4033;

  h2 {
    margin: 0 0 8px;
    font-size: 1.15rem;
    color: #2c1e16;
  }

  p {
    margin: 0;
    font-size: 0.92rem;
  }

  button {
    margin-top: 14px;
    padding: 8px 16px;
    border-radius: 8px;
    border: none;
    background: #8c5a3c;
    color: #ffffff;
    font-weight: 600;
    cursor: pointer;
  }
`

export const SkeletonCard = styled.div`
  height: 110px;
  border-radius: 14px;
  background: #efe9e2;
  margin-bottom: 14px;
  animation: ${shimmer} 1.4s ease-in-out infinite;
`

export const SectionBlock = styled.section`
  margin-bottom: 28px;

  h2 {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: 1.25rem;
    color: #2c1e16;
    margin: 0 0 12px;
  }
`

export const ResultsGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

export const AuditCard = styled.div`
  background: #ffffff;
  border: 1px solid #e8e2db;
  border-radius: 14px;
  padding: 18px 20px;
  box-shadow: 0 4px 14px rgba(44, 30, 22, 0.04);

  .card-header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    margin-bottom: 10px;
  }

  .card-title {
    font-weight: 700;
    font-size: 1rem;
    color: #2c1e16;
  }

  .card-id {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 0.78rem;
    color: #736964;
  }

  .card-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    font-size: 0.88rem;
    color: #5c4033;
  }

  .price-strong {
    font-weight: 700;
    color: #2c1e16;
  }
`

export const StatusBadge = styled.span<{ $tone: 'green' | 'amber' | 'red' | 'neutral' }>`
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  background: ${({ $tone }) =>
    $tone === 'green'
      ? '#edf7f0'
      : $tone === 'amber'
        ? '#fdf6ea'
        : $tone === 'red'
          ? '#fdecec'
          : '#f5efe8'};
  color: ${({ $tone }) =>
    $tone === 'green'
      ? '#2d7d46'
      : $tone === 'amber'
        ? '#9a6700'
        : $tone === 'red'
          ? '#c92a2a'
          : '#5c4033'};
`
