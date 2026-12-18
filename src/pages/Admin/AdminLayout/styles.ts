import styled from 'styled-components'

export const LayoutWrapper = styled.div`
  --admin-bg: #fafaf7;
  --admin-surface: #ffffff;
  --admin-surface-alt: #fafaf7;
  --admin-hover-bg: #f5efe8;
  --admin-border: #e8e2db;
  --admin-input-border: #d2c8bf;
  --admin-text: #2c1e16;
  --admin-text-secondary: #5c4033;
  --admin-text-muted: #736964;
  --admin-accent: #8c5a3c;
  --admin-accent-contrast: #ffffff;
  --admin-skeleton: #efe9e2;

  &[data-admin-theme='dark'] {
    --admin-bg: #14100e;
    --admin-surface: #1e1815;
    --admin-surface-alt: #261f1b;
    --admin-hover-bg: #2b231e;
    --admin-border: #322923;
    --admin-input-border: #463930;
    --admin-text: #f5efea;
    --admin-text-secondary: #d6cac0;
    --admin-text-muted: #b8aba0;
    --admin-accent: #a67554;
    --admin-accent-contrast: #ffffff;
    --admin-skeleton: #2a221d;
  }

  min-height: 100vh;
  display: flex;
  background-color: var(--admin-bg);
  color: var(--admin-text);
  font-family: 'Plus Jakarta Sans', sans-serif;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`

export const Sidebar = styled.aside`
  width: 260px;
  flex-shrink: 0;
  background: var(--admin-surface);
  border-right: 1px solid var(--admin-border);
  padding: 28px 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;

  @media (max-width: 900px) {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid var(--admin-border);
    padding: 16px 20px;
  }
`

export const BrandHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--admin-border);

  .brand-title {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--admin-text);
    text-decoration: none;
  }

  .brand-badge {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--admin-accent);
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
    color: var(--admin-text-secondary);
    transition:
      background-color 0.2s ease,
      color 0.2s ease;

    &:hover {
      background-color: var(--admin-hover-bg);
      color: var(--admin-text);
    }

    &.active {
      background-color: var(--admin-accent);
      color: var(--admin-accent-contrast);
    }
  }
`

export const SidebarFooter = styled.div`
  padding-top: 16px;
  border-top: 1px solid var(--admin-border);
  display: flex;
  flex-direction: column;
  gap: 8px;

  .theme-toggle-btn {
    display: inline-flex;
    align-items: center;
    justify-content: flex-start;
    gap: 8px;
    width: 100%;
    font-size: 0.88rem;
    font-weight: 600;
    color: var(--admin-text);
    background: var(--admin-surface-alt);
    border: 1px solid var(--admin-border);
    padding: 9px 12px;
    border-radius: 8px;
    cursor: pointer;
    transition:
      background-color 0.2s ease,
      border-color 0.2s ease;

    &:hover {
      background-color: var(--admin-hover-bg);
    }
  }

  a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 0.88rem;
    font-weight: 600;
    color: var(--admin-text-secondary);
    text-decoration: none;
    padding: 8px 12px;
    border-radius: 8px;

    &:hover {
      background-color: var(--admin-hover-bg);
      color: var(--admin-text);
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
