import styled from 'styled-components'

export const ApprovalsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`

export const PageHeader = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 12px;

  h1 {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: 1.85rem;
    color: var(--admin-text);
    margin: 0 0 6px;
  }

  p {
    color: var(--admin-text-muted);
    font-size: 0.94rem;
    margin: 0;
  }

  .pending-count {
    display: inline-flex;
    align-items: center;
    padding: 6px 14px;
    border-radius: 999px;
    background: var(--admin-hover-bg);
    border: 1px solid var(--admin-border);
    color: var(--admin-text-secondary);
    font-size: 0.85rem;
    font-weight: 700;
  }
`

export const PendingList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`

export const PendingCard = styled.article`
  background: var(--admin-surface);
  border: 1px solid var(--admin-border);
  border-radius: 14px;
  padding: 20px;
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 20px;

  @media (max-width: 780px) {
    grid-template-columns: 1fr;
  }

  .media-column {
    display: flex;
    flex-direction: column;
    gap: 8px;

    .main-photo {
      width: 100%;
      height: 160px;
      object-fit: cover;
      border-radius: 10px;
      background: var(--admin-surface-alt);
      border: 1px solid var(--admin-border);
    }

    .thumb-row {
      display: flex;
      gap: 6px;
      overflow-x: auto;

      img {
        width: 48px;
        height: 40px;
        object-fit: cover;
        border-radius: 6px;
        border: 1px solid var(--admin-border);
      }
    }
  }

  .content-column {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 8px;

    h2 {
      margin: 0;
      font-size: 1.2rem;
      color: var(--admin-text);
    }

    .status-pill {
      padding: 4px 10px;
      border-radius: 999px;
      background: #fef0c7;
      color: #b54708;
      font-size: 0.75rem;
      font-weight: 700;
    }
  }

  .meta-line {
    font-size: 0.88rem;
    color: var(--admin-text-muted);
    margin: 0;
  }

  .owner-box {
    background: var(--admin-surface-alt);
    border: 1px solid var(--admin-border);
    border-radius: 10px;
    padding: 10px 14px;
    font-size: 0.86rem;
    color: var(--admin-text-secondary);
  }

  .rooms-list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;

    .room-chip {
      padding: 6px 10px;
      border-radius: 8px;
      background: var(--admin-surface-alt);
      border: 1px solid var(--admin-border);
      font-size: 0.82rem;
      color: var(--admin-text);
    }
  }

  .actions-row {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-top: auto;
    padding-top: 8px;

    button {
      padding: 9px 16px;
      border-radius: 9px;
      font-size: 0.88rem;
      font-weight: 700;
      cursor: pointer;
      border: none;

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }

    .approve-btn {
      background: #067647;
      color: #ffffff;

      &:hover:not(:disabled) {
        background: #055a36;
      }
    }

    .reject-btn {
      background: transparent;
      border: 1px solid #f04438;
      color: #d92d20;

      &:hover:not(:disabled) {
        background: rgba(217, 45, 32, 0.08);
      }
    }
  }
`

export const EmptyBox = styled.div`
  background: var(--admin-surface);
  border: 1px dashed var(--admin-border);
  border-radius: 14px;
  padding: 40px 24px;
  text-align: center;
  color: var(--admin-text-muted);

  h2 {
    margin: 0 0 8px;
    font-size: 1.1rem;
    color: var(--admin-text);
  }

  p {
    margin: 0;
    font-size: 0.9rem;
  }
`

export const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(20, 16, 14, 0.65);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 1200;
`

export const ModalCard = styled.div`
  width: 100%;
  max-width: 460px;
  background: var(--admin-surface);
  border: 1px solid var(--admin-border);
  border-radius: 14px;
  padding: 24px;
  color: var(--admin-text);
  display: flex;
  flex-direction: column;
  gap: 14px;

  h2 {
    margin: 0;
    font-size: 1.2rem;
    color: var(--admin-text);
  }

  p {
    margin: 0;
    font-size: 0.9rem;
    color: var(--admin-text-muted);
  }

  textarea {
    width: 100%;
    min-height: 90px;
    padding: 10px 12px;
    border-radius: 10px;
    border: 1px solid var(--admin-input-border);
    background: var(--admin-surface-alt);
    color: var(--admin-text);
    font-family: inherit;
    font-size: 0.9rem;
    resize: vertical;
  }

  .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;

    button {
      padding: 9px 16px;
      border-radius: 9px;
      font-weight: 600;
      font-size: 0.88rem;
      cursor: pointer;
    }

    .cancel-btn {
      background: transparent;
      border: 1px solid var(--admin-border);
      color: var(--admin-text);
    }

    .confirm-reject-btn {
      border: none;
      background: #d92d20;
      color: #ffffff;

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }
  }
`
