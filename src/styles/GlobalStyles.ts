"use client";

import { createGlobalStyle } from "styled-components";

/**
 * Global Styles with @font-face declarations for all custom fonts
 * - Primary Font: Dazzed (Heading font)
 * - Secondary Font: FH Lecturis (Body font)
 */
export const GlobalStyles = createGlobalStyle`
  /* ==================== Primary Font: Dazzed ==================== */
  @font-face {
    font-family: 'Dazzed';
    src: url('/fonts/primary/Dazzed-Regular.otf') format('opentype');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: 'Dazzed';
    src: url('/fonts/primary/Dazzed-Medium.otf') format('opentype');
    font-weight: 500;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: 'Dazzed';
    src: url('/fonts/primary/Dazzed-SemiBold.otf') format('opentype');
    font-weight: 600;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: 'Dazzed';
    src: url('/fonts/primary/Dazzed-Bold.otf') format('opentype');
    font-weight: 700;
    font-style: normal;
    font-display: swap;
  }

  /* ==================== Secondary Font: FH Lecturis ==================== */
  @font-face {
    font-family: 'FH Lecturis';
    src: url('/fonts/secondary/fhlecturistest-regular.otf') format('opentype');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: 'FH Lecturis';
    src: url('/fonts/secondary/fhlecturistest-light.otf') format('opentype');
    font-weight: 300;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: 'FH Lecturis';
    src: url('/fonts/secondary/fhlecturistest-bold.otf') format('opentype');
    font-weight: 700;
    font-style: normal;
    font-display: swap;
  }

  /* ==================== Secondary Font: FH Lecturis Rounded ==================== */
  @font-face {
    font-family: 'FH Lecturis Rounded';
    src: url('/fonts/secondary/fhlecturisroundedtest-regular.otf') format('opentype');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: 'FH Lecturis Rounded';
    src: url('/fonts/secondary/fhlecturisroundedtest-light.otf') format('opentype');
    font-weight: 300;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: 'FH Lecturis Rounded';
    src: url('/fonts/secondary/fhlecturisroundedtest-bold.otf') format('opentype');
    font-weight: 700;
    font-style: normal;
    font-display: swap;
  }

  /* ==================== Global Typography ==================== */
  * {
    box-sizing: border-box;
    padding: 0;
    margin: 0;
  }

  html,
  body {
    width: 100%;
    height: 100%;
    overflow-x: hidden;
    overflow-y: auto;
  }

  body {
    background: ${({ theme }) => theme.palette.shades.shade2} !important;
    color: ${({ theme }) => theme.palette.white} !important;
    font-family: ${({ theme }) => theme.fonts.secondary};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    -webkit-overflow-scrolling: touch;
    line-height: ${({ theme }) => theme.typography.lineHeights.normal};
    transition: background-color 0.2s ease, color 0.2s ease;
  }

  /* ==================== Headings (Primary Font) ==================== */
  h1, h2, h3, h4, h5, h6 {
    font-family: ${({ theme }) => theme.fonts.primary};
    font-weight: ${({ theme }) => theme.fontWeights.bold};
    line-height: ${({ theme }) => theme.typography.lineHeights.tight};
    color: ${({ theme }) => theme.palette.text};
    margin: 0;
  }

  h1 {
    font-size: ${({ theme }) => theme.typography.primary.xl.fontSize};
  }

  h2 {
    font-size: ${({ theme }) => theme.typography.secondary.xl.fontSize};
  }

  h3 {
    font-size: ${({ theme }) => theme.typography.primary.l.fontSize};
  }

  h4 {
    font-size: ${({ theme }) => theme.typography.primary.m.fontSize};
  }

  h5 {
    font-size: ${({ theme }) => theme.typography.secondary.m.fontSize};
  }

  h6 {
    font-size: ${({ theme }) => theme.typography.quinary.m.fontSize};
  }

  /* ==================== Paragraphs & Body Text ==================== */
  p {
    font-family: ${({ theme }) => theme.fonts.secondary};
    font-size: ${({ theme }) => theme.typography.bodycopy.regular.m.fontSize};
    font-weight: ${({ theme }) => theme.fontWeights.normal};
    line-height: ${({ theme }) => theme.typography.lineHeights.normal};
    color: ${({ theme }) => theme.palette.text};
    margin: 0;
  }

  /* ==================== Links ==================== */
  a {
    color: inherit;
    text-decoration: none;
  }

  /* ==================== Lists ==================== */
  ul, ol {
    list-style: none;
    padding: 0;
    margin: 0;
  }
`;


