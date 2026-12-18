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
    color: var(--admin-text, #2c1e16);
    margin: 0 0 6px;
  }

  p {
    margin: 0;
    color: var(--admin-text-muted, #736964);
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
      color: var(--admin-text-muted, #736964);
    }

    input {
      width: 100%;
      padding: 12px 14px 12px 40px;
      border-radius: 10px;
      border: 1px solid var(--admin-input-border, #d2c8bf);
      background: var(--admin-surface, #ffffff);
      font-family: inherit;
      font-size: 0.95rem;
      color: var(--admin-text, #2c1e16);

      &:focus {
        outline: none;
        border-color: var(--admin-accent, #8c5a3c);
      }
    }
  }

  button {
    padding: 12px 22px;
    border-radius: 10px;
    border: none;
    background: var(--admin-accent, #8c5a3c);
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
  border: 1px solid
    ${({ $active }) => ($active ? 'var(--admin-accent, #8c5a3c)' : 'var(--admin-border, #e8e2db)')};
  background: ${({ $active }) =>
    $active ? 'var(--admin-accent, #8c5a3c)' : 'var(--admin-surface, #ffffff)'};
  color: ${({ $active }) => ($active ? '#ffffff' : 'var(--admin-text-secondary, #5c4033)')};
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
`

export const StateCard = styled.div<{ $isError?: boolean }>`
  background: ${({ $isError }) => ($isError ? 'rgba(224, 49, 49, 0.12)' : 'var(--admin-surface, #ffffff)')};
  border: 1px solid
    ${({ $isError }) => ($isError ? 'rgba(224, 49, 49, 0.35)' : 'var(--admin-border, #e8e2db)')};
  border-radius: 14px;
  padding: 32px 24px;
  text-align: center;
  color: var(--admin-text-secondary, #5c4033);

  h2 {
    margin: 0 0 8px;
    font-size: 1.15rem;
    color: var(--admin-text, #2c1e16);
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
    background: var(--admin-accent, #8c5a3c);
    color: #ffffff;
    font-weight: 600;
    cursor: pointer;
  }
`

export const SkeletonCard = styled.div`
  height: 110px;
  border-radius: 14px;
  background: var(--admin-skeleton, #efe9e2);
  margin-bottom: 14px;
  animation: ${shimmer} 1.4s ease-in-out infinite;
`

export const SectionBlock = styled.section`
  margin-bottom: 28px;

  h2 {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: 1.25rem;
    color: var(--admin-text, #2c1e16);
    margin: 0 0 12px;
  }
`

export const ResultsGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

export const AuditCard = styled.div`
  background: var(--admin-surface, #ffffff);
  border: 1px solid var(--admin-border, #e8e2db);
  border-radius: 14px;
  padding: 18px 20px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);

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
    color: var(--admin-text, #2c1e16);
  }

  .card-id {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 0.78rem;
    color: var(--admin-text-muted, #736964);
  }

  .card-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    font-size: 0.88rem;
    color: var(--admin-text-secondary, #5c4033);
  }

  .price-strong {
    font-weight: 700;
    color: var(--admin-text, #2c1e16);
  }

  .card-actions {
    margin-top: 14px;
    padding-top: 12px;
    border-top: 1px solid var(--admin-border, #e8e2db);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
  }

  .role-select {
    padding: 7px 12px;
    border-radius: 8px;
    border: 1px solid var(--admin-input-border, #d2c8bf);
    background: var(--admin-surface-alt, #ffffff);
    color: var(--admin-text, #2c1e16);
    font-family: inherit;
    font-size: 0.86rem;
    font-weight: 600;
  }

  .btn-action {
    padding: 7px 14px;
    border-radius: 8px;
    border: 1px solid var(--admin-accent, #8c5a3c);
    background: var(--admin-accent, #8c5a3c);
    color: #ffffff;
    font-size: 0.84rem;
    font-weight: 600;
    cursor: pointer;

    &:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }
  }

  .btn-danger {
    padding: 7px 14px;
    border-radius: 8px;
    border: 1px solid #c92a2a;
    background: transparent;
    color: #e05252;
    font-size: 0.84rem;
    font-weight: 600;
    cursor: pointer;

    &:hover {
      background: rgba(201, 42, 42, 0.12);
    }
  }

  .self-note {
    font-size: 0.8rem;
    color: var(--admin-text-muted, #736964);
  }
`

export const StatusBadge = styled.span<{ $tone: 'green' | 'amber' | 'red' | 'neutral' }>`
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  background: ${({ $tone }) =>
    $tone === 'green'
      ? 'rgba(45, 125, 70, 0.16)'
      : $tone === 'amber'
        ? 'rgba(217, 155, 38, 0.18)'
        : $tone === 'red'
          ? 'rgba(224, 49, 49, 0.16)'
          : 'var(--admin-hover-bg, #f5efe8)'};
  color: ${({ $tone }) =>
    $tone === 'green'
      ? '#3da35d'
      : $tone === 'amber'
        ? '#d99b26'
        : $tone === 'red'
          ? '#e05252'
          : 'var(--admin-text-secondary, #5c4033)'};
`

export const CancelModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(20, 16, 14, 0.65);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 1300;
`

export const CancelModalBox = styled.div`
  width: 100%;
  max-width: 460px;
  background: var(--admin-surface, #ffffff);
  border: 1px solid var(--admin-border, #e8e2db);
  border-radius: 16px;
  padding: 26px;
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.35);

  h2 {
    font-family: 'Playfair Display', Georgia, serif;
    margin: 0 0 8px;
    font-size: 1.35rem;
    color: var(--admin-text, #2c1e16);
  }

  p {
    margin: 0 0 16px;
    font-size: 0.9rem;
    color: var(--admin-text-secondary, #5c4033);
    line-height: 1.5;
  }

  label {
    display: block;
    font-size: 0.86rem;
    font-weight: 600;
    color: var(--admin-text, #2c1e16);
    margin-bottom: 6px;
  }

  textarea {
    width: 100%;
    min-height: 88px;
    padding: 10px 12px;
    border-radius: 10px;
    border: 1px solid var(--admin-input-border, #d2c8bf);
    background: var(--admin-surface-alt, #ffffff);
    color: var(--admin-text, #2c1e16);
    font-family: inherit;
    font-size: 0.9rem;
    resize: vertical;
    margin-bottom: 18px;

    &:focus {
      outline: none;
      border-color: var(--admin-accent, #8c5a3c);
    }
  }

  .actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
  }

  button {
    padding: 10px 16px;
    border-radius: 10px;
    font-weight: 600;
    cursor: pointer;
    border: 1px solid var(--admin-border, #e8e2db);

    &:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }
  }

  .btn-cancel {
    background: var(--admin-surface-alt, #ffffff);
    color: var(--admin-text, #2c1e16);
  }

  .btn-confirm-danger {
    background: #c92a2a;
    border-color: #c92a2a;
    color: #ffffff;
  }
`
