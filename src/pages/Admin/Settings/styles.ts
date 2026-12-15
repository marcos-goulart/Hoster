import styled, { keyframes } from 'styled-components'

const shimmer = keyframes`
  0% { opacity: 0.55; }
  50% { opacity: 0.9; }
  100% { opacity: 0.55; }
`

export const SettingsHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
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

  .meta-updated {
    font-size: 0.82rem;
    color: #5c4033;
    background: #f5efe8;
    padding: 6px 12px;
    border-radius: 999px;
    font-weight: 600;
  }
`

export const SettingsForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 18px;
  max-width: 780px;
`

export const SettingCard = styled.div`
  background: #ffffff;
  border: 1px solid #e8e2db;
  border-radius: 16px;
  padding: 22px;
  box-shadow: 0 6px 20px rgba(44, 30, 22, 0.04);

  .card-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 6px;
  }

  label {
    font-size: 1rem;
    font-weight: 700;
    color: #2c1e16;
  }

  .preview-pill {
    font-size: 0.8rem;
    font-weight: 700;
    color: #8c5a3c;
    background: #f5efe8;
    padding: 4px 10px;
    border-radius: 999px;
  }

  .description {
    margin: 0 0 14px;
    font-size: 0.88rem;
    color: #736964;
    line-height: 1.45;
  }

  input {
    width: 100%;
    max-width: 240px;
    padding: 10px 14px;
    border-radius: 10px;
    border: 1px solid #d2c8bf;
    font-family: inherit;
    font-size: 0.96rem;
    color: #2c1e16;

    &:focus {
      outline: none;
      border-color: #8c5a3c;
    }
  }

  .error-text {
    display: block;
    margin-top: 8px;
    font-size: 0.82rem;
    color: #e03131;
    font-weight: 500;
  }
`

export const FormActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 6px;

  button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 11px 20px;
    border-radius: 10px;
    font-size: 0.92rem;
    font-weight: 600;
    cursor: pointer;
    border: 1px solid #e8e2db;

    &:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }
  }

  .btn-save {
    background: #8c5a3c;
    border-color: #8c5a3c;
    color: #ffffff;
  }

  .btn-reset {
    background: #ffffff;
    color: #2c1e16;
  }
`

export const SkeletonBlock = styled.div`
  height: 132px;
  max-width: 780px;
  border-radius: 16px;
  background: #efe9e2;
  margin-bottom: 16px;
  animation: ${shimmer} 1.4s ease-in-out infinite;
`

export const ErrorBox = styled.div`
  max-width: 780px;
  background: #fdecec;
  border: 1px solid #f7cbcb;
  border-radius: 14px;
  padding: 20px;
  color: #2c1e16;

  p {
    margin: 0 0 12px;
  }

  button {
    padding: 8px 16px;
    border-radius: 8px;
    border: none;
    background: #8c5a3c;
    color: #ffffff;
    font-weight: 600;
    cursor: pointer;
  }
`
