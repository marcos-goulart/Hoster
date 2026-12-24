import styled from 'styled-components'
import type { HotelStatus } from '../../services/host'

export const Container = styled.main`
  max-width: 1100px;
  margin: 0 auto;
  padding: 28px 20px 64px;
  min-height: 75vh;
  font-family: 'Plus Jakarta Sans', sans-serif;
`

export const Header = styled.div`
  margin-bottom: 24px;

  h1 {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: 2rem;
    color: #2c1e16;
    margin: 0 0 8px;
  }

  p {
    color: #5c4033;
    font-size: 0.96rem;
    margin: 0;
  }
`

export const TabsRow = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 24px;
  border-bottom: 1px solid #e8e2db;
  padding-bottom: 12px;
`

export const TabButton = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 10px;
  border: 1px solid ${({ $active }) => ($active ? '#5c4033' : '#e0d6cc')};
  background: ${({ $active }) => ($active ? '#5c4033' : '#ffffff')};
  color: ${({ $active }) => ($active ? '#ffffff' : '#2c1e16')};
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.18s ease;

  &:hover {
    background: ${({ $active }) => ($active ? '#4a3228' : '#f5efe8')};
  }
`

export const FormCard = styled.form`
  background: #ffffff;
  border: 1px solid #e8e2db;
  border-radius: 16px;
  padding: 28px;
  box-shadow: 0 6px 20px rgba(44, 30, 22, 0.05);
  display: flex;
  flex-direction: column;
  gap: 20px;

  h2 {
    font-size: 1.15rem;
    color: #2c1e16;
    margin: 0;
    padding-bottom: 10px;
    border-bottom: 1px solid #efe9e2;
  }
`

export const GridTwo = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  label {
    font-size: 0.86rem;
    font-weight: 600;
    color: #2c1e16;
  }

  input,
  textarea {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid #d2c8bf;
    border-radius: 10px;
    font-size: 0.92rem;
    color: #2c1e16;
    background: #fafaf7;
    font-family: inherit;

    &:focus {
      outline: none;
      border-color: #8c5a3c;
      background: #ffffff;
    }
  }

  textarea {
    min-height: 90px;
    resize: vertical;
  }

  .error-text {
    font-size: 0.8rem;
    color: #b42318;
    font-weight: 500;
  }

  .hint-text {
    font-size: 0.78rem;
    color: #736964;
  }
`

export const RoomBox = styled.div`
  background: #fafaf7;
  border: 1px solid #e8e2db;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;

  .room-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    strong {
      font-size: 0.94rem;
      color: #2c1e16;
    }

    button {
      background: transparent;
      border: none;
      color: #b42318;
      font-size: 0.84rem;
      font-weight: 600;
      cursor: pointer;
    }
  }
`

export const ActionsBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 8px;

  .secondary-btn {
    padding: 10px 16px;
    border-radius: 10px;
    border: 1px solid #d2c8bf;
    background: #ffffff;
    color: #2c1e16;
    font-weight: 600;
    font-size: 0.88rem;
    cursor: pointer;

    &:hover {
      background: #f5efe8;
    }
  }

  .submit-btn {
    padding: 12px 24px;
    border-radius: 10px;
    border: none;
    background: #5c4033;
    color: #ffffff;
    font-weight: 700;
    font-size: 0.94rem;
    cursor: pointer;

    &:hover:not(:disabled) {
      background: #4a3228;
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }
`

export const ListingsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
`

export const HotelListingCard = styled.article`
  background: #ffffff;
  border: 1px solid #e8e2db;
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 14px rgba(44, 30, 22, 0.05);

  .cover-img {
    width: 100%;
    height: 170px;
    object-fit: cover;
    background: #f5efe8;
  }

  .card-body {
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    flex: 1;
  }

  .card-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 8px;

    h3 {
      margin: 0;
      font-size: 1.05rem;
      color: #2c1e16;
    }
  }

  .location {
    font-size: 0.85rem;
    color: #736964;
    margin: 0;
  }

  .rooms-summary {
    font-size: 0.86rem;
    color: #5c4033;
    font-weight: 600;
  }

  .rejection-box {
    margin-top: 4px;
    padding: 10px 12px;
    border-radius: 8px;
    background: #fef3f2;
    border: 1px solid #fecdca;
    color: #b42318;
    font-size: 0.84rem;
    line-height: 1.4;
  }
`

const STATUS_STYLES: Record<HotelStatus, { bg: string; color: string }> = {
  PENDING_APPROVAL: { bg: '#fef0c7', color: '#b54708' },
  APPROVED: { bg: '#d1fae5', color: '#065f46' },
  REJECTED: { bg: '#fee4e2', color: '#b42318' },
  PAUSED: { bg: '#f2f4f7', color: '#344054' },
}

export const StatusBadge = styled.span<{ $status: HotelStatus }>`
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  white-space: nowrap;
  background: ${({ $status }) => STATUS_STYLES[$status].bg};
  color: ${({ $status }) => STATUS_STYLES[$status].color};
`

export const EmptyState = styled.div`
  background: #ffffff;
  border: 1px dashed #d2c8bf;
  border-radius: 14px;
  padding: 40px 24px;
  text-align: center;
  color: #5c4033;

  h3 {
    margin: 0 0 8px;
    color: #2c1e16;
  }

  p {
    margin: 0;
    font-size: 0.92rem;
  }
`
