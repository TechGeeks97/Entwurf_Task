"use client";

import styled from "styled-components";


interface EmptyStateProps {
  message: string;
  description?: string;
}


const EmptyStateContainer = styled.div`
  grid-column: 1 / -1;
  text-align: center;
  padding: 3rem 2rem;
  color: ${({ theme }) => theme.palette.textSecondary};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 2rem 1rem;
  }
`;

const EmptyStateMessage = styled.p`
  font-size: 1rem;
  font-weight: 500;
  margin: 0 0 0.5rem;
  color: ${({ theme }) => theme.palette.text};
`;

const EmptyStateDescription = styled.p`
  font-size: 0.875rem;
  margin: 0;
  color: ${({ theme }) => theme.palette.textSecondary};
`;


export function EmptyState({ message, description }: EmptyStateProps) {
  return (
    <EmptyStateContainer role="status" aria-live="polite">
      <EmptyStateMessage>{message}</EmptyStateMessage>
      {description && <EmptyStateDescription>{description}</EmptyStateDescription>}
    </EmptyStateContainer>
  );
}


