"use client";

import styled, { css } from "styled-components";

interface ButtonContainerProps {
  $variant: "primary" | "secondary";
}

const primaryStyles = css`
  background: ${({ theme }) => theme.palette.primary};
  color: ${({ theme }) => theme.palette.white};
  border-color: transparent;
`;

const secondaryStyles = css`
  background: transparent;
  color: ${({ theme }) => theme.palette.text};
  border-color: ${({ theme }) => theme.palette.border};
`;

export const ButtonContainer = styled.button<ButtonContainerProps>`
  padding: ${({ theme }) => `${theme.spacing.md} ${theme.spacing.xl}`};
  font-size: ${({ theme }) => theme.typography.button.xl.fontSize};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  border: 1px solid;
  cursor: pointer;
  transition: ${({ theme }) => theme.transitions.base};

  ${({ $variant }) => ($variant === "primary" ? primaryStyles : secondaryStyles)}

  &:hover:not(:disabled) {
    opacity: 0.9;
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;


