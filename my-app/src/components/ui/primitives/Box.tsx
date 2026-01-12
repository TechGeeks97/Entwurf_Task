"use client";

import styled from "styled-components";

interface BoxProps {
  $padding?: keyof typeof import("@/types/theme").lightTheme.spacing;
  $margin?: keyof typeof import("@/types/theme").lightTheme.spacing;
  $bg?: keyof typeof import("@/types/theme").lightTheme.colors | "transparent";
  $borderRadius?: keyof typeof import("@/types/theme").lightTheme.borderRadius;
}

export const Box = styled.div<BoxProps>`
  padding: ${({ theme, $padding }) => ($padding ? theme.spacing[$padding] : "0")};
  margin: ${({ theme, $margin }) => ($margin ? theme.spacing[$margin] : "0")};
  background: ${({ theme, $bg = "transparent" }) =>
    $bg === "transparent" ? "transparent" : theme.colors[$bg as keyof typeof theme.colors]};
  border-radius: ${({ theme, $borderRadius }) =>
    $borderRadius ? theme.borderRadius[$borderRadius] : "0"};
`;


