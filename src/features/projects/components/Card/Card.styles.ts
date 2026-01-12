"use client";

import Link from "next/link";
import Image from "next/image";
import styled from "styled-components";

export const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 18rem;
  aspect-ratio: 437 / 288;
  background: ${({ theme }) => theme.palette.border};
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 0.25rem;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: ${({ theme }) => theme.palette.lime};
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: 2;
    pointer-events: none;
    mix-blend-mode: normal;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    height: auto;
    min-height: 14rem;
    aspect-ratio: 437 / 288;
  }
`;

export const HoverOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  z-index: 3;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease, visibility 0.3s ease;
  pointer-events: none;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 1.25rem;
  }
`;

export const CardContainer = styled(Link)`
  display: flex;
  flex-direction: column;
  background: transparent;
  border: none;
  border-radius: 0.25rem;
  transition: ${({ theme }) => theme.transitions.base};
  text-decoration: none;
  color: inherit;
  position: relative;
  overflow: hidden;

  &:hover ${ImageWrapper}::before {
    opacity: 0.8;
  }

  &:hover ${HoverOverlay} {
    opacity: 1;
    visibility: visible;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    &:hover ${ImageWrapper}::before {
      opacity: 0;
    }

    &:hover ${HoverOverlay} {
      opacity: 0;
      visibility: hidden;
    }
  }
`;

export const StyledImage = styled(Image)`
  object-fit: cover;
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
`;

export const OverlayContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
`;

export const OverlayTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 1.5rem;
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.palette.shades.shade2};
  margin: 0;
  line-height: 1.3;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 1.25rem;
  }
`;

export const OverlayCategory = styled.span`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 0.875rem;
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme }) => theme.palette.purple};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 0.75rem;
  }
`;

export const OverlayDescription = styled.p`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 0.875rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.palette.shades.shade2};
  margin: 0.75rem 0 0 0;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 0.8125rem;
    line-height: 1.5;
    -webkit-line-clamp: 3;
    margin-top: 0.5rem;
  }
`;

export const ArrowIconWrapper = styled.div`
  align-self: flex-start;
  margin-top: auto;
  padding-top: 1rem;
  color: ${({ theme }) => theme.palette.shades.shade2};
`;

export const LArrowIcon = styled.svg`
  width: 24px;
  height: 24px;
  flex-shrink: 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    width: 20px;
    height: 20px;
  }
`;

export const CardContent = styled.div`
  padding: ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.lg} 0;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 1.25rem 1.25rem 1.25rem 0;
  }
`;

export const ProjectTitle = styled.h3`
font-family: ${({ theme }) => theme.fonts.primary};
  font-size: ${({ theme }) => theme.typography.quinary.l.fontSize};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => theme.palette.white};
  margin: 0;
  padding: 0;
  text-align: left;
  line-height: ${({ theme }) => theme.typography.lineHeights.normal};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 0.9375rem;
  }
`;

export const ClientName = styled.p`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: ${({ theme }) => theme.typography.quinary.xs.fontSize};
  color: ${({ theme }) => theme.palette.white};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0;
  padding: 0;
  text-align: left;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 0.6875rem;
  }
`;

