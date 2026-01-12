"use client";

import styled from "styled-components";

interface FlexProps {
  $direction?: "row" | "column";
  $align?: "flex-start" | "flex-end" | "center" | "stretch" | "baseline";
  $justify?: "flex-start" | "flex-end" | "center" | "space-between" | "space-around" | "space-evenly";
  $gap?: keyof typeof import("@/styles/Theme").lightTheme.spacing;
  $wrap?: boolean;
}

export const Flex = styled.div<FlexProps>`
  display: flex;
  flex-direction: ${({ $direction = "row" }) => $direction};
  align-items: ${({ $align = "stretch" }) => $align};
  justify-content: ${({ $justify = "flex-start" }) => $justify};
  gap: ${({ theme, $gap = "sm" }) => theme.spacing[$gap]};
  flex-wrap: ${({ $wrap = false }) => ($wrap ? "wrap" : "nowrap")};
`;


