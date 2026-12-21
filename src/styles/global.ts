import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  ::-webkit-scrollbar{
    display: none;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  html {
    font-size: var(--a11y-font-scale, 100%);
  }

  html, body {
    scroll-behavior: auto !important;
  }

  html.lenis,
  html.lenis body {
    height: auto;
  }

  .lenis.lenis-smooth {
    scroll-behavior: auto !important;
  }

  html, body, #root {
    line-height: 1.6;
    min-height: 100%;
  }

  body {
    font-family: ${(props) => props.theme.fontFamily.sans};
    font-size: ${(props) => props.theme.fontSize.base};
    background-color: ${(props) => props.theme.colors.bgMain};
    color: ${(props) => props.theme.colors.textMain};
    font-weight: ${(props) => props.theme.fontWeight.normal};
    width: 100%;
    height: 100%;
  }

  h1, h2, h3, h4 {
    font-family: ${(props) => props.theme.fontFamily.heading};
    font-weight: ${(props) => props.theme.fontWeight.semibold};
    color: ${(props) => props.theme.colors.primaryDark};
  }

  a {
    text-decoration: none;
    color: inherit;
    transition: all 0.3s ease;
  }

  :focus-visible {
    outline: 3px solid ${(props) => props.theme.colors.accentWarm};
    outline-offset: 2px;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  html.a11y-high-contrast body {
    background-color: #ffffff !important;
    color: #110c09 !important;
  }

  html.a11y-high-contrast h1,
  html.a11y-high-contrast h2,
  html.a11y-high-contrast h3,
  html.a11y-high-contrast h4,
  html.a11y-high-contrast p,
  html.a11y-high-contrast label,
  html.a11y-high-contrast span {
    color: #110c09;
  }

  html.a11y-high-contrast a,
  html.a11y-high-contrast button,
  html.a11y-high-contrast input,
  html.a11y-high-contrast select,
  html.a11y-high-contrast textarea {
    border-color: #2c1e16 !important;
  }

  html.a11y-high-contrast :focus-visible {
    outline: 3px solid #000000 !important;
    outline-offset: 3px;
  }

  html.a11y-highlight-links a,
  html.a11y-highlight-links nav button {
    text-decoration: underline !important;
    text-underline-offset: 3px;
    text-decoration-thickness: 2px;
  }

  html.a11y-reduce-motion *,
  html.a11y-reduce-motion *::before,
  html.a11y-reduce-motion *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
`
