"use client";

import styled from "styled-components";

interface PaginationButtonProps {
  $active?: boolean;
}

export const PaginationContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  margin: ${({ theme }) => `${theme.spacing.xxl} 0`};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin: ${({ theme }) => `${theme.spacing.xl} 0`};
    gap: ${({ theme }) => theme.spacing.xs};
  }
`;

export const PaginationButton = styled.button.withConfig({
  shouldForwardProp: (prop) => prop !== "$active",
})<PaginationButtonProps>`
  background: ${({ theme, $active }) =>
    $active ? theme.palette.lime : theme.palette.shades.shade1};
  border: 1px solid
    ${({ theme, $active }) => ($active ? theme.palette.lime : theme.palette.border)};
  color: ${({ theme, $active }) =>
    $active ? theme.palette.black : theme.palette.white};
  width: 40px;
  height: 40px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-family: ${({ theme }) => theme.fonts.raleway};
  font-weight: 500;
  font-size: 1rem; /* 16px */
  line-height: 1.5rem; /* 24px */
  letter-spacing: 0;
  transition: ${({ theme }) => theme.transitions.base};

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.palette.lime};
    background: ${({ theme, $active }) =>
      $active ? theme.palette.lime : theme.palette.shades.shade1};
    color: ${({ theme, $active }) =>
      $active ? theme.palette.black : theme.palette.white};
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: 36px;
    height: 36px;
    font-size: ${({ theme }) => theme.typography.quinary.xs.fontSize};
  }
`;


