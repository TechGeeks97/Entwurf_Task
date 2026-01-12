"use client";

import styled from "styled-components";

interface BoxProps {
  $padding?: keyof typeof import("@/styles/Theme").lightTheme.spacing;
  $margin?: keyof typeof import("@/styles/Theme").lightTheme.spacing;
  $bg?: keyof typeof import("@/styles/Theme").lightTheme.palette | "transparent";
  $borderRadius?: keyof typeof import("@/styles/Theme").lightTheme.borderRadius;
}

export const Box = styled.div<BoxProps>`
  padding: ${({ theme, $padding }) => ($padding ? theme.spacing[$padding] : "0")};
  margin: ${({ theme, $margin }) => ($margin ? theme.spacing[$margin] : "0")};
  background: ${({ theme, $bg = "transparent" }) =>
    $bg === "transparent" ? "transparent" : theme.palette[$bg as keyof typeof theme.palette]};
  border-radius: ${({ theme, $borderRadius }) =>
    $borderRadius ? theme.borderRadius[$borderRadius] : "0"};
`;


