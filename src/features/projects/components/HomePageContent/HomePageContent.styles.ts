"use client";

import styled from "styled-components";
import { Container } from "@/components/ui/primitives";

export const HomeContainer = styled(Container)`
  padding-top: ${({ theme }) => theme.spacing.xxl};
  min-height: calc(100vh - 200px);
  overflow: visible;
  position: relative;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding-top: 2.5rem;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding-top: ${({ theme }) => theme.spacing.xl};
    overflow: visible;
  }
`;

export const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.lg};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    margin-bottom: 2.5rem;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    gap: ${({ theme }) => theme.spacing.sm};
    margin-bottom: ${({ theme }) => theme.spacing.xl};
    overflow: visible;
    flex-wrap: nowrap;
    width: 100%;
  }
`;

export const PageTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.secondary};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  font-size: ${({ theme }) => theme.typography.secondary.xl.fontSize};
  line-height: ${({ theme }) => theme.typography.secondary.xl.lineHeight};
  letter-spacing: 0.1px;
  color: ${({ theme }) => theme.palette.white};
  margin: 0;
  flex-shrink: 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: 2.5rem;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 1.75rem;
    flex-shrink: 0;
    white-space: nowrap;
    margin-right: ${({ theme }) => theme.spacing.sm};
  }
`;

export const FilterContainer = styled.div`
  display: flex;
  gap: 0.375rem;
  align-items: center;
  flex-wrap: nowrap;
  flex-shrink: 0;
  position: relative;
  z-index: ${({ theme }) => theme.zIndex.dropdown};
  overflow: visible;
  max-width: 100%;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    gap: 0.3125rem; /* 5px on mobile */
    overflow: visible;
    flex-wrap: nowrap;
    flex-shrink: 1;
    min-width: 0;
  }

  @media (max-width: 480px) {
    gap: 0.25rem; /* 4px on very small screens */
    flex-wrap: nowrap;
    flex-shrink: 1;
    min-width: 0;
  }
`;


