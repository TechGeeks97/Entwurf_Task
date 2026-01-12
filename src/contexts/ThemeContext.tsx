"use client";

import React, { createContext, useContext, useState } from "react";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { Theme } from "@/types/Theme";
import { lightTheme, darkTheme } from "@/styles/Theme";

interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {

  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") {
     
      return false;
    }
    
    try {
      const saved = localStorage.getItem("theme");
  
      if (saved === "dark" || saved === "light") {
        return saved === "dark";
      }

      return false;
    } catch (error) {
     
      console.warn("Failed to read theme from localStorage:", error);
      return false;
    }
  });

 
  const toggleTheme = () => {
    setIsDark((prev) => {
      const newTheme = !prev;
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("theme", newTheme ? "dark" : "light");
        } catch (error) {
          console.warn("Failed to save theme to localStorage:", error);
        }
      }
      return newTheme;
    });
  };

  const theme = isDark ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
      <StyledThemeProvider theme={theme}>{children}</StyledThemeProvider>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}


