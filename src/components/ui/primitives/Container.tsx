"use client";

import styled from "styled-components";

interface ContainerProps {
  $maxWidth?: string;
  $padding?: keyof typeof import("@/styles/Theme").lightTheme.spacing | "container";
}

export const Container = styled.div<ContainerProps>`
  max-width: ${({ $maxWidth, theme }) => $maxWidth || theme.container.maxWidth};
  margin: 0 auto;
  

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding-left: ${({ theme, $padding = "container" }) =>
      $padding === "container"
        ? theme.container.padding.tablet
        : theme.spacing[$padding as keyof typeof theme.spacing]};
    padding-right: ${({ theme, $padding = "container" }) =>
      $padding === "container"
        ? theme.container.padding.tablet
        : theme.spacing[$padding as keyof typeof theme.spacing]};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding-left: ${({ theme, $padding = "container" }) =>
      $padding === "container"
        ? theme.container.padding.mobile
        : theme.spacing[$padding as keyof typeof theme.spacing]};
    padding-right: ${({ theme, $padding = "container" }) =>
      $padding === "container"
        ? theme.container.padding.mobile
        : theme.spacing[$padding as keyof typeof theme.spacing]};
  }
`;


