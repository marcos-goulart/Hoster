import styled from 'styled-components'

export const BroadcastHeader = styled.div`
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
  background: #ffffff;
  border: 1px solid #e8e2db;
  border-radius: 16px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  box-shadow: 0 6px 20px rgba(44, 30, 22, 0.04);

  .field-group {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  label {
    font-size: 0.88rem;
    font-weight: 600;
    color: #2c1e16;
  }

  input,
  select,
  textarea {
    width: 100%;
    padding: 11px 14px;
    border-radius: 10px;
    border: 1px solid #d2c8bf;
    font-family: inherit;
    font-size: 0.94rem;
    color: #2c1e16;
    background: #ffffff;

    &:focus {
      outline: none;
      border-color: #8c5a3c;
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
  background: #ffffff;
  border: 1px solid #e8e2db;
  border-radius: 16px;
  padding: 22px;
  box-shadow: 0 6px 20px rgba(44, 30, 22, 0.04);

  .preview-title {
    font-size: 0.8rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #736964;
    margin: 0 0 14px;
  }

  .bell-mockup {
    border: 1px solid #e8e2db;
    border-radius: 12px;
    padding: 16px;
    background: #fafaf7;
    display: flex;
    gap: 12px;
    align-items: flex-start;
  }

  .bell-icon {
    width: 36px;
    height: 36px;
    border-radius: 10px;
    background: #f5efe8;
    color: #8c5a3c;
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
    color: #8c5a3c;
    background: #f5efe8;
    padding: 2px 8px;
    border-radius: 999px;
  }

  .time-label {
    font-size: 0.75rem;
    color: #736964;
  }

  h3 {
    margin: 0 0 4px;
    font-size: 0.96rem;
    color: #2c1e16;
  }

  p {
    margin: 0;
    font-size: 0.88rem;
    color: #5c4033;
    line-height: 1.45;
  }

  .action-link {
    display: inline-block;
    margin-top: 8px;
    font-size: 0.8rem;
    font-weight: 600;
    color: #8c5a3c;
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
  background: #ffffff;
  border-radius: 16px;
  padding: 28px;
  box-shadow: 0 16px 40px rgba(44, 30, 22, 0.18);

  h2 {
    font-family: 'Playfair Display', Georgia, serif;
    margin: 0 0 10px;
    font-size: 1.35rem;
    color: #2c1e16;
  }

  p {
    margin: 0 0 22px;
    color: #5c4033;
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
    border: 1px solid #e8e2db;
  }

  .btn-cancel {
    background: #ffffff;
    color: #2c1e16;
  }

  .btn-confirm {
    background: #8c5a3c;
    color: #ffffff;
    border-color: #8c5a3c;
  }
`
