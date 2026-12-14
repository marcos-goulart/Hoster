import styled from 'styled-components'

export const LayoutWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  background-color: #fafaf7;
  color: #2c1e16;
  font-family: 'Plus Jakarta Sans', sans-serif;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`

export const Sidebar = styled.aside`
  width: 260px;
  flex-shrink: 0;
  background: #ffffff;
  border-right: 1px solid #e8e2db;
  padding: 28px 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;

  @media (max-width: 900px) {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid #e8e2db;
    padding: 16px 20px;
  }
`

export const BrandHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e8e2db;

  .brand-title {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: 1.5rem;
    font-weight: 700;
    color: #2c1e16;
    text-decoration: none;
  }

  .brand-badge {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #8c5a3c;
  }
`

export const NavList = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 16px;

  @media (max-width: 900px) {
    flex-direction: row;
    flex-wrap: wrap;
    margin-top: 8px;
  }

  a {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 11px 14px;
    border-radius: 10px;
    text-decoration: none;
    font-size: 0.92rem;
    font-weight: 600;
    color: #5c4033;
    transition:
      background-color 0.2s ease,
      color 0.2s ease;

    &:hover {
      background-color: #f5efe8;
      color: #2c1e16;
    }

    &.active {
      background-color: #8c5a3c;
      color: #ffffff;
    }
  }
`

export const SidebarFooter = styled.div`
  padding-top: 16px;
  border-top: 1px solid #e8e2db;

  a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 0.88rem;
    font-weight: 600;
    color: #5c4033;
    text-decoration: none;
    padding: 8px 12px;
    border-radius: 8px;

    &:hover {
      background-color: #f5efe8;
      color: #2c1e16;
    }
  }
`

export const MainArea = styled.main`
  flex: 1;
  min-width: 0;
  padding: 32px 36px;

  @media (max-width: 768px) {
    padding: 20px 16px;
  }
`
