import styled from 'styled-components'

export const FallbackWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background-color: #fafaf7;
  font-family: 'Plus Jakarta Sans', sans-serif;
`

export const FallbackCard = styled.div`
  width: 100%;
  max-width: 520px;
  background: #ffffff;
  border: 1px solid #e8e2db;
  border-radius: 16px;
  padding: 40px 32px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(44, 30, 22, 0.08);
`

export const Badge = styled.span`
  display: inline-block;
  padding: 6px 14px;
  border-radius: 999px;
  background: #f5efe8;
  color: #8c5a3c;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  margin-bottom: 16px;
`

export const Title = styled.h1`
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 28px;
  font-weight: 700;
  color: #2c1e16;
  margin: 0 0 12px;
`

export const Description = styled.p`
  font-size: 15px;
  line-height: 1.6;
  color: #736964;
  margin: 0 0 28px;
`

export const ActionsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
`

export const PrimaryButton = styled.button`
  padding: 12px 22px;
  border-radius: 10px;
  border: none;
  background: #8c5a3c;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background: #72462c;
  }
`

export const SecondaryButton = styled.button`
  padding: 12px 22px;
  border-radius: 10px;
  border: 1px solid #e8e2db;
  background: #ffffff;
  color: #2c1e16;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background: #fafaf7;
  }
`
