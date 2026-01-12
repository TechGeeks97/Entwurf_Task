"use client";

import { ThemeProvider } from "@/contexts/ThemeContext";
import { StyledComponentsRegistry } from "./StyledComponentsRegistry";
import { GlobalStyles } from "@/styles/GlobalStyles";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <StyledComponentsRegistry>
      <ThemeProvider>
        <GlobalStyles />
        {children}
      </ThemeProvider>
    </StyledComponentsRegistry>
  );
}
