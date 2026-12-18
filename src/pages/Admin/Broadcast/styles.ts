import styled from 'styled-components'

export const BroadcastHeader = styled.div`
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

export const BroadcastGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
  gap: 24px;
  align-items: start;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`

export const FormCard = styled.form`
  background: var(--admin-surface, #ffffff);
  border: 1px solid var(--admin-border, #e8e2db);
  border-radius: 16px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);

  .field-group {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  label {
    font-size: 0.88rem;
    font-weight: 600;
    color: var(--admin-text, #2c1e16);
  }

  input,
  select,
  textarea {
    width: 100%;
    padding: 11px 14px;
    border-radius: 10px;
    border: 1px solid var(--admin-input-border, #d2c8bf);
    font-family: inherit;
    font-size: 0.94rem;
    color: var(--admin-text, #2c1e16);
    background: var(--admin-surface-alt, #ffffff);

    &:focus {
      outline: none;
      border-color: var(--admin-accent, #8c5a3c);
    }
  }

  textarea {
    min-height: 110px;
    resize: vertical;
  }

  .error-text {
    font-size: 0.82rem;
    color: #e03131;
  }

  .suggestions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 4px;
  }

  .suggestion-chip {
    padding: 4px 10px;
    border-radius: 999px;
    border: 1px solid #e8e2db;
    background: #fafaf7;
    color: #5c4033;
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;

    &:hover {
      background: #f5efe8;
    }
  }

  .submit-btn {
    align-self: flex-start;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 12px 22px;
    border: none;
    border-radius: 10px;
    background: #8c5a3c;
    color: #ffffff;
    font-size: 0.94rem;
    font-weight: 600;
    cursor: pointer;

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }
`

export const PreviewCard = styled.div`
  background: var(--admin-surface, #ffffff);
  border: 1px solid var(--admin-border, #e8e2db);
  border-radius: 16px;
  padding: 22px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);

  .preview-title {
    font-size: 0.8rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--admin-text-muted, #736964);
    margin: 0 0 14px;
  }

  .bell-mockup {
    border: 1px solid var(--admin-border, #e8e2db);
    border-radius: 12px;
    padding: 16px;
    background: var(--admin-surface-alt, #fafaf7);
    display: flex;
    gap: 12px;
    align-items: flex-start;
  }

  .bell-icon {
    width: 36px;
    height: 36px;
    border-radius: 10px;
    background: var(--admin-hover-bg, #f5efe8);
    color: var(--admin-accent, #8c5a3c);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .bell-body {
    flex: 1;
    min-width: 0;
  }

  .bell-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    margin-bottom: 4px;
  }

  .type-pill {
    font-size: 0.72rem;
    font-weight: 700;
    color: var(--admin-accent, #8c5a3c);
    background: var(--admin-hover-bg, #f5efe8);
    padding: 2px 8px;
    border-radius: 999px;
  }

  .time-label {
    font-size: 0.75rem;
    color: var(--admin-text-muted, #736964);
  }

  h3 {
    margin: 0 0 4px;
    font-size: 0.96rem;
    color: var(--admin-text, #2c1e16);
  }

  p {
    margin: 0;
    font-size: 0.88rem;
    color: var(--admin-text-secondary, #5c4033);
    line-height: 1.45;
  }

  .action-link {
    display: inline-block;
    margin-top: 8px;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--admin-accent, #8c5a3c);
  }
`

export const ConfirmOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(44, 30, 22, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 1300;
`

export const ConfirmBox = styled.div`
  width: 100%;
  max-width: 440px;
  background: var(--admin-surface, #ffffff);
  border: 1px solid var(--admin-border, #e8e2db);
  border-radius: 16px;
  padding: 28px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.35);

  h2 {
    font-family: 'Playfair Display', Georgia, serif;
    margin: 0 0 10px;
    font-size: 1.35rem;
    color: var(--admin-text, #2c1e16);
  }

  p {
    margin: 0 0 22px;
    color: var(--admin-text-secondary, #5c4033);
    font-size: 0.92rem;
    line-height: 1.5;
  }

  .actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
  }

  button {
    padding: 10px 18px;
    border-radius: 10px;
    font-weight: 600;
    cursor: pointer;
    border: 1px solid var(--admin-border, #e8e2db);
  }

  .btn-cancel {
    background: var(--admin-surface-alt, #ffffff);
    color: var(--admin-text, #2c1e16);
  }

  .btn-confirm {
    background: var(--admin-accent, #8c5a3c);
    color: #ffffff;
    border-color: var(--admin-accent, #8c5a3c);
  }
`
