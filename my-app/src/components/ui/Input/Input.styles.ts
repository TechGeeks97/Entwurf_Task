"use client";

import styled, { css } from "styled-components";

export type InputVariant = "default" | "dark";

interface InputContainerProps {
  $variant?: InputVariant;
}

const defaultStyles = css`
  background: ${({ theme }) => theme.palette.white};
  border: 1px solid ${({ theme }) => theme.palette.border};
  color: ${({ theme }) => theme.palette.text};

  &::placeholder {
    color: ${({ theme }) => theme.palette.shades.shade3};
  }
`;

const darkStyles = css`
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: ${({ theme }) => theme.palette.white};

  &::placeholder {
    color: rgba(255, 255, 255, 0.5);
  }
`;

export const InputContainer = styled.input<InputContainerProps>`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: ${({ theme }) => theme.fontWeights.normal};
  padding: 0.6rem 1rem;
  font-size: 0.75rem;
  line-height: 0.75rem;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  width: 100%;
  box-sizing: border-box;
  transition: ${({ theme }) => theme.transitions.base};

  ${({ $variant = "default" }) => ($variant === "dark" ? darkStyles : defaultStyles)}

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.palette.primary};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.typography.quinary.m.fontSize};
    line-height: ${({ theme }) => theme.typography.quinary.m.fontSize};
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    font-size: ${({ theme }) => theme.typography.quinary.l.fontSize};
    line-height: ${({ theme }) => theme.typography.quinary.l.fontSize};
  }

  @media (min-width: 1600px) {
    font-size: ${({ theme }) => theme.typography.quinary.xl.fontSize};
    line-height: ${({ theme }) => theme.typography.quinary.xl.fontSize};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.typography.quinary.s.fontSize};
    line-height: ${({ theme }) => theme.typography.quinary.s.fontSize};
  }
`;

