"use client";

import Link from "next/link";
import Image from "next/image";
import styled, { css } from "styled-components";

const hoverEffect = css`
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  }
`;

export const CardContainer = styled(Link)`
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.palette.surface};
  border: 1px solid ${({ theme }) => theme.palette.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  overflow: hidden;
  transition: ${({ theme }) => theme.transitions.base};
  text-decoration: none;
  color: inherit;
  ${hoverEffect}
`;

export const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: ${({ theme }) => theme.palette.border};
`;

export const StyledImage = styled(Image)`
  object-fit: cover;
  transition: ${({ theme }) => theme.transitions.slow};

  ${CardContainer}:hover & {
    transform: scale(1.05);
  }
`;

export const CardContent = styled.div`
  padding: ${({ theme }) => theme.spacing.lg};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

export const CardCategory = styled.span`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: ${({ theme }) => theme.fontWeights.normal};
  font-size: ${({ theme }) => theme.typography.components.album.code.xl.fontSize};
  line-height: ${({ theme }) => theme.typography.components.album.code.xl.lineHeight};
  color: ${({ theme }) => theme.palette.textSecondary};
  margin: 0;
  display: block;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.typography.components.album.code.l.fontSize};
    line-height: ${({ theme }) => theme.typography.components.album.code.l.lineHeight};
  }
`;

export const CardClient = styled.span`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: ${({ theme }) => theme.fontWeights.normal};
  font-size: ${({ theme }) => theme.typography.quinary.xs.fontSize};
  line-height: ${({ theme }) => theme.typography.quinary.xs.fontSize};
  color: ${({ theme }) => theme.palette.textSecondary};
  margin: 0;
  display: block;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.typography.quinary.l.fontSize};
    line-height: ${({ theme }) => theme.typography.quinary.l.fontSize};
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    font-size: ${({ theme }) => theme.typography.quinary.xl.fontSize};
    line-height: ${({ theme }) => theme.typography.quinary.xl.fontSize};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.typography.quinary.s.fontSize};
    line-height: ${({ theme }) => theme.typography.quinary.s.fontSize};
  }
`;

export const CardTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  font-size: ${({ theme }) => theme.typography.components.playlist.title.xl.fontSize};
  line-height: ${({ theme }) => theme.typography.components.playlist.title.xl.lineHeight};
  letter-spacing: 0;
  color: ${({ theme }) => theme.palette.text};
  margin: 0;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) and (max-width: calc(${({ theme }) => theme.breakpoints.desktop} - 1px)) {
    font-size: ${({ theme }) => theme.typography.components.playlist.title.l.fontSize};
    line-height: ${({ theme }) => theme.typography.components.playlist.title.l.lineHeight};
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) and (max-width: calc(${({ theme }) => theme.breakpoints.tablet} - 1px)) {
    font-size: ${({ theme }) => theme.typography.components.playlist.title.m.fontSize};
    line-height: ${({ theme }) => theme.typography.components.playlist.title.m.lineHeight};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.typography.components.playlist.title.s.fontSize};
    line-height: ${({ theme }) => theme.typography.components.playlist.title.s.lineHeight};
  }
`;

export const CardDescription = styled.p`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: ${({ theme }) => theme.fontWeights.normal};
  font-size: ${({ theme }) => theme.typography.components.playlist.description.xl.fontSize};
  line-height: ${({ theme }) => theme.typography.components.playlist.description.xl.lineHeight};
  color: ${({ theme }) => theme.palette.textSecondary};
  margin: 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.typography.components.playlist.description.s.fontSize};
    line-height: ${({ theme }) => theme.typography.components.playlist.description.s.lineHeight};
  }
`;


