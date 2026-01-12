"use client";

import styled, { createGlobalStyle } from "styled-components";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";


const GlobalStyle = createGlobalStyle`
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
    background: ${({ theme }) => theme.palette.shades.shade2};
    color: ${({ theme }) => theme.palette.text};
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
      Ubuntu, Cantarell, 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    -webkit-overflow-scrolling: touch;
  }

  a {
    color: inherit;
    text-decoration: none;
  }
`;


const LayoutContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-height: 100vh;
  overflow-y: visible;
  position: relative;
  padding-bottom: env(safe-area-inset-bottom);
`;

const Main = styled.main`
  flex: 1;
  width: 100%;
`;


interface LayoutProps {
  children: React.ReactNode;
  activeNav?: string;
}


export function Layout({ children, activeNav }: LayoutProps) {
  return (
    <>
      <GlobalStyle />
      <LayoutContainer>
        <Navbar activeNav={activeNav} />
        <Main>{children}</Main>
        <Footer />
      </LayoutContainer>
    </>
  );
}
