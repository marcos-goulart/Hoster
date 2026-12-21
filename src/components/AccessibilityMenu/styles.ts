import styled from 'styled-components'

export const A11yWrapper = styled.div`
  position: fixed;
  left: 20px;
  bottom: 20px;
  z-index: 1250;
  font-family: 'Plus Jakarta Sans', sans-serif;

  @media (max-width: 768px) {
    left: 14px;
    bottom: 14px;
  }
`

export const TriggerButton = styled.button`
  width: 48px;
  height: 48px;
  border-radius: 999px;
  border: 2px solid #ffffff;
  background-color: #2c1e16;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  cursor: pointer;
  box-shadow: 0 8px 22px rgba(44, 30, 22, 0.28);
  transition:
    transform 0.2s ease,
    background-color 0.2s ease;

  &:hover {
    background-color: #8c5a3c;
    transform: translateY(-2px);
  }
`

export const PopoverPanel = styled.div`
  position: absolute;
  left: 0;
  bottom: 60px;
  width: 310px;
  max-width: calc(100vw - 28px);
  background: #ffffff;
  border: 1px solid #e8e2db;
  border-radius: 16px;
  padding: 18px;
  box-shadow: 0 14px 36px rgba(44, 30, 22, 0.2);
  color: #2c1e16;

  .panel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 14px;
    padding-bottom: 10px;
    border-bottom: 1px solid #e8e2db;

    h2 {
      margin: 0;
      font-size: 1rem;
      font-weight: 700;
      color: #2c1e16;
      font-family: 'Plus Jakarta Sans', sans-serif;
    }

    .btn-close {
      background: transparent;
      border: 1px solid transparent;
      color: #5c4033;
      width: 30px;
      height: 30px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;

      &:hover {
        background: #f5efe8;
      }
    }
  }

  .section-label {
    display: block;
    font-size: 0.8rem;
    font-weight: 700;
    color: #5c4033;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    margin-bottom: 8px;
  }

  .font-controls {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin-bottom: 14px;

    button {
      padding: 8px 6px;
      border-radius: 8px;
      border: 1px solid #d2c8bf;
      background: #fafaf7;
      color: #2c1e16;
      font-size: 0.84rem;
      font-weight: 700;
      cursor: pointer;

      &:hover {
        background: #f5efe8;
      }

      &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
    }
  }

  .toggles-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
`

export const ToggleOption = styled.button<{ $active: boolean }>`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid ${({ $active }) => ($active ? '#8c5a3c' : '#e8e2db')};
  background: ${({ $active }) => ($active ? '#f5efe8' : '#ffffff')};
  color: #2c1e16;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  text-align: left;

  .status-pill {
    font-size: 0.74rem;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 999px;
    background: ${({ $active }) => ($active ? '#8c5a3c' : '#efe9e2')};
    color: ${({ $active }) => ($active ? '#ffffff' : '#5c4033')};
  }
`
