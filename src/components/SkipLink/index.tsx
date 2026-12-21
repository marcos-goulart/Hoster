import styled from 'styled-components'

const SkipAnchor = styled.a`
  position: fixed;
  top: -120px;
  left: 16px;
  z-index: 9999;
  padding: 12px 18px;
  border-radius: 10px;
  background-color: #2c1e16;
  color: #ffffff;
  font-size: 0.92rem;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  transition: top 0.15s ease;

  &:focus,
  &:focus-visible {
    top: 16px;
    outline: 3px solid #c5a059;
    outline-offset: 2px;
  }
`

export function SkipLink() {
  return <SkipAnchor href="#main-content">Pular para o conteúdo principal</SkipAnchor>
}
