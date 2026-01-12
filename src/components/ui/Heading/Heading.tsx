"use client";

import styled from "styled-components";

interface HeadingProps {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
  weight?: "normal" | "medium" | "semibold" | "bold";
  children: React.ReactNode;
}

/**
 * Reusable Heading component using primary font (Dazzed)
 * 
 * @example
 * <Heading as="h1" size="2xl" weight="bold">Main Title</Heading>
 * <Heading as="h2" size="xl">Subtitle</Heading>
 */
export function Heading({
  as = "h2",
  size = "2xl",
  weight = "bold",
  children,
  ...props
}: HeadingProps & React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <StyledHeading as={as} $size={size} $weight={weight} {...props}>
      {children}
    </StyledHeading>
  );
}

const StyledHeading = styled.h2<{
  $size: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
  $weight: "normal" | "medium" | "semibold" | "bold";
}>`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: ${({ theme, $size }) => {
    const sizeMap: Record<typeof $size, string> = {
      sm: theme.typography.primary.s.fontSize,
      md: theme.typography.primary.m.fontSize,
      lg: theme.typography.primary.l.fontSize,
      xl: theme.typography.primary.xl.fontSize,
      "2xl": theme.typography.primary.xl.fontSize,
      "3xl": theme.typography.primary.xl.fontSize,
    };
    return sizeMap[$size];
  }};
  font-weight: ${({ theme, $weight }) => theme.fontWeights[$weight]};
  line-height: ${({ theme }) => theme.typography.lineHeights.tight};
  color: ${({ theme }) => theme.palette.text};
  margin: 0;
`;


