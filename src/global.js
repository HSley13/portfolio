import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  :root {
    --bg: ${({ theme }) => theme.body};
    --surface: ${({ theme }) => theme.surface || "#FFFFFF"};
    --text: ${({ theme }) => theme.text};
    --muted: ${({ theme }) => theme.secondaryText};
    --border: ${({ theme }) => theme.border || "#E2E8F0"};
    --accent: ${({ theme }) => theme.accent || theme.imageHighlight};
    --accent-soft: ${({ theme }) => theme.accentSoft || theme.highlight};
  }

  *,
  *::after,
  *::before {
    box-sizing: border-box;
  }

  body {
    align-items: center;
    background: ${({ theme }) => theme.body};
    color: ${({ theme }) => theme.text};
    display: flex;
    font-family: BlinkMacSystemFont, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    transition: all 0.25s linear;
  }

  #root {
    width: 100%;
  }`;
