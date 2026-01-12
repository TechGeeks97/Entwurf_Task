"use client";

import styled from "styled-components";

interface ParagraphProps {
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
  weight?: "normal" | "medium" | "semibold" | "bold";
  children: React.ReactNode;
}


export function Paragraph({
  size = "md",
  weight = "normal",
  children,
  ...props
}: ParagraphProps & React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <StyledParagraph $size={size} $weight={weight} {...props}>
      {children}
    </StyledParagraph>
  );
}

const StyledParagraph = styled.p<{
  $size: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
  $weight: "normal" | "medium" | "semibold" | "bold";
}>`
  font-family: ${({ theme }) => theme.fonts.secondary};
  font-size: ${({ theme, $size }) => {
    const sizeMap: Record<typeof $size, string> = {
      sm: theme.typography.bodycopy.regular.s.fontSize,
      md: theme.typography.bodycopy.regular.m.fontSize,
      lg: theme.typography.bodycopy.regular.l.fontSize,
      xl: theme.typography.bodycopy.regular.xl.fontSize,
      "2xl": theme.typography.bodycopy.large.xl.fontSize,
      "3xl": theme.typography.secondary.l.fontSize,
    };
    return sizeMap[$size];
  }};
  font-weight: ${({ theme, $weight }) => theme.fontWeights[$weight]};
  line-height: ${({ theme }) => theme.typography.lineHeights.normal};
  color: ${({ theme }) => theme.palette.text};
  margin: 0;
`;


