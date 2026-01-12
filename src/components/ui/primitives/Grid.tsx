"use client";

import styled from "styled-components";

interface GridProps {
  $columns?: number | string;
  $gap?: keyof typeof import("@/styles/Theme").lightTheme.spacing;
  $minItemWidth?: string;
}

export const Grid = styled.div<GridProps>`
  display: grid;
  grid-template-columns: ${({ $columns = 1 }) =>
    typeof $columns === "number" ? `repeat(${$columns}, 1fr)` : $columns};
  gap: ${({ theme, $gap = "md" }) => theme.spacing[$gap]};
  ${({ $minItemWidth }) =>
    $minItemWidth ? `grid-template-columns: repeat(auto-fill, minmax(${$minItemWidth}, 1fr));` : ""}
`;


