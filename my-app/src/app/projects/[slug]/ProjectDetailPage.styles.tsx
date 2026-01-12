"use client";

import Image from "next/image";
import styled from "styled-components";

export const ProjectContainer = styled.article`
  width: 100%;
  padding: 0;
`;

export const HeroSection = styled.section`
  position: relative;
  width: 100%;
  padding: 0;
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.palette.shades.shade2};
  overflow: hidden;
`;

export const HeroImage = styled(Image)`
  object-fit: cover;
  width: 100%;
  height: auto;
  display: block;
  margin: 0;
  padding: 0;
`;

export const ContentSection = styled.section`
  background: ${({ theme }) => theme.palette.shades.shade2};
  padding: 0;
`;

export const ContentGrid = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 750px 1fr;
  gap: 3rem;
  padding: 3rem 2rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 450px 1fr;
    gap: 2rem;
    padding: 2rem 2rem;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 180px 1fr;
    padding: 2rem 1rem;
    gap: 1rem;
  }
`;

export const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const RightColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

export const Title = styled.h1`
  font-family: ${({ theme }) => theme.fonts.secondary};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  font-size: ${({ theme }) => theme.typography.primary.xl.fontSize};
  line-height: ${({ theme }) => theme.typography.primary.xl.lineHeight};
  color: ${({ theme }) => theme.palette.lime};
  margin: 0;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) and (max-width: calc(${({ theme }) => theme.breakpoints.desktop} - 1px)) {
    font-size: ${({ theme }) => theme.typography.primary.l.fontSize};
    line-height: ${({ theme }) => theme.typography.primary.l.lineHeight};
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) and (max-width: calc(${({ theme }) => theme.breakpoints.tablet} - 1px)) {
    font-size: ${({ theme }) => theme.typography.primary.m.fontSize};
    line-height: ${({ theme }) => theme.typography.primary.m.lineHeight};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.typography.primary.s.fontSize};
    line-height: ${({ theme }) => theme.typography.primary.s.lineHeight};
  }
`;

export const MetadataInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const MetadataText = styled.p`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  font-size: ${({ theme }) => theme.typography.components.playlist.title.xl.fontSize};
  line-height: ${({ theme }) => theme.typography.components.playlist.title.xl.lineHeight};
  color: ${({ theme }) => theme.palette.white};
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

export const ClientName = styled.span`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  font-size: ${({ theme }) => theme.typography.components.playlist.title.xl.fontSize};
  line-height: ${({ theme }) => theme.typography.components.playlist.title.xl.lineHeight};
  color: ${({ theme }) => theme.palette.white};
  display: inline-block;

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

export const DateText = styled.span`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: ${({ theme }) => theme.fontWeights.normal};
  font-size: 0.875rem;
  line-height: 0.875rem;
  letter-spacing: -0.06px;
  text-transform: uppercase;
  vertical-align: middle;
  color: ${({ theme }) => theme.palette.white};
  display: inline-block;
`;

export const CategoryAndIconsWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
  width: 100%;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    gap: 0.5rem;
  }
`;

export const CategoryButton = styled.button`
  background: ${({ theme }) => theme.palette.black};
  color: ${({ theme }) => theme.palette.white};
  border: none;
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  font-weight: ${({ theme }) => theme.fontWeights.normal};
  border-radius: 0.25rem;
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  white-space: nowrap;
  font-family: ${({ theme }) => theme.fonts.primary};
  line-height: 1.5;
`;

export const IconButtons = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
  flex-shrink: 0;
`;

export const IconButton = styled.button`
  background: transparent;
  border: none;
  color: ${({ theme }) => theme.palette.white};
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s ease;

  svg {
    color: ${({ theme }) => theme.palette.white};
    stroke: ${({ theme }) => theme.palette.white};
  }

  &:hover:not(:disabled) {
    color: ${({ theme }) => theme.palette.white};
    opacity: 0.8;

    svg {
      color: ${({ theme }) => theme.palette.white};
      stroke: ${({ theme }) => theme.palette.white};
    }
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const SeeMoreButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: ${({ theme }) => theme.palette.shades.shade2};
  color: ${({ theme }) => theme.palette.white};
  padding: 0.75rem 1.5rem;
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: ${({ theme }) => theme.fontWeights.normal};
  font-size: 1rem;
  line-height: 1rem;
  letter-spacing: 0;
  border-radius: 4px;
  text-decoration: none;
  transition: all 0.2s ease;
  border: none;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
    transform: translateX(4px);
  }
`;

export const ShortDescription = styled.p`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: ${({ theme }) => theme.fontWeights.normal};
  font-size: ${({ theme }) => theme.typography.bodycopy.large.xl.fontSize};
  line-height: ${({ theme }) => theme.typography.bodycopy.large.xl.lineHeight};
  color: ${({ theme }) => theme.palette.white};
  margin: 0;

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    font-size: ${({ theme }) => theme.typography.bodycopy.large.xl.fontSize};
    line-height: ${({ theme }) => theme.typography.bodycopy.large.xl.lineHeight};
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) and (max-width: calc(${({ theme }) => theme.breakpoints.desktop} - 1px)) {
    font-size: ${({ theme }) => theme.typography.bodycopy.large.l.fontSize};
    line-height: ${({ theme }) => theme.typography.bodycopy.large.l.lineHeight};
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) and (max-width: calc(${({ theme }) => theme.breakpoints.tablet} - 1px)) {
    font-size: ${({ theme }) => theme.typography.bodycopy.large.m.fontSize};
    line-height: ${({ theme }) => theme.typography.bodycopy.large.m.lineHeight};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.typography.bodycopy.large.s.fontSize};
    line-height: ${({ theme }) => theme.typography.bodycopy.large.s.lineHeight};
  }
`;

export const BodyContent = styled.div`
  color: ${({ theme }) => theme.palette.white} !important;
  font-size: 1rem;
  line-height: 1.75;

  & > * {
    color: ${({ theme }) => theme.palette.white} !important;
  }

  p {
    color: ${({ theme }) => theme.palette.white} !important;
    margin-bottom: 1.5rem;
  }

  p:last-child {
    margin-bottom: 0;
  }

  div,
  span {
    color: ${({ theme }) => theme.palette.white} !important;
  }

  ul,
  ol,
  li {
    color: ${({ theme }) => theme.palette.white} !important;
  }

  a {
    color: ${({ theme }) => theme.palette.white} !important;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    color: ${({ theme }) => theme.palette.white} !important;
  }

  strong,
  em,
  b,
  i {
    color: ${({ theme }) => theme.palette.white} !important;
  }

  [class*="portabletext"] {
    color: ${({ theme }) => theme.palette.white} !important;

    * {
      color: ${({ theme }) => theme.palette.white} !important;
    }
  }
`;

export const SecondaryContentWrapper = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 2rem;
  padding-left: calc(450px + 2rem + 2rem); 

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding-left: 2rem;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 0 1rem;
  }
`;

export const SecondaryBodyContent = styled.div`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: ${({ theme }) => theme.fontWeights.normal};
  font-size: ${({ theme }) => theme.typography.bodycopy.regular.xl.fontSize};
  line-height: ${({ theme }) => theme.typography.bodycopy.regular.xl.lineHeight};
  letter-spacing: 0;
  vertical-align: middle;
  color: ${({ theme }) => theme.palette.white} !important;

  & > * {
    color: ${({ theme }) => theme.palette.white} !important;
  }

  p {
    font-family: ${({ theme }) => theme.fonts.primary};
    font-weight: ${({ theme }) => theme.fontWeights.normal};
    font-size: ${({ theme }) => theme.typography.bodycopy.regular.xl.fontSize};
    line-height: ${({ theme }) => theme.typography.bodycopy.regular.xl.lineHeight};
    letter-spacing: 0;
    vertical-align: middle;
    color: ${({ theme }) => theme.palette.white} !important;
    margin-bottom: 1.5rem;
  }

  p:last-child {
    margin-bottom: 0;
  }

  div,
  span {
    color: ${({ theme }) => theme.palette.white} !important;
  }

  ul,
  ol,
  li {
    color: ${({ theme }) => theme.palette.white} !important;
  }

  a {
    color: ${({ theme }) => theme.palette.white} !important;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    color: ${({ theme }) => theme.palette.white} !important;
  }

  strong,
  em,
  b,
  i {
    color: ${({ theme }) => theme.palette.white} !important;
  }

  [class*="portabletext"] {
    color: ${({ theme }) => theme.palette.white} !important;

    * {
      color: ${({ theme }) => theme.palette.white} !important;
    }
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    font-size: ${({ theme }) => theme.typography.bodycopy.regular.xl.fontSize};
    line-height: ${({ theme }) => theme.typography.bodycopy.regular.xl.lineHeight};

    p {
      font-size: ${({ theme }) => theme.typography.bodycopy.regular.xl.fontSize};
      line-height: ${({ theme }) => theme.typography.bodycopy.regular.xl.lineHeight};
    }
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) and (max-width: calc(${({ theme }) => theme.breakpoints.desktop} - 1px)) {
    font-size: ${({ theme }) => theme.typography.bodycopy.regular.l.fontSize};
    line-height: ${({ theme }) => theme.typography.bodycopy.regular.l.lineHeight};

    p {
      font-size: ${({ theme }) => theme.typography.bodycopy.regular.l.fontSize};
      line-height: ${({ theme }) => theme.typography.bodycopy.regular.l.lineHeight};
    }
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) and (max-width: calc(${({ theme }) => theme.breakpoints.tablet} - 1px)) {
    font-size: ${({ theme }) => theme.typography.bodycopy.regular.m.fontSize};
    line-height: ${({ theme }) => theme.typography.bodycopy.regular.m.lineHeight};

    p {
      font-size: ${({ theme }) => theme.typography.bodycopy.regular.m.fontSize};
      line-height: ${({ theme }) => theme.typography.bodycopy.regular.m.lineHeight};
    }
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.typography.bodycopy.regular.s.fontSize};
    line-height: ${({ theme }) => theme.typography.bodycopy.regular.s.lineHeight};

    p {
      font-size: ${({ theme }) => theme.typography.bodycopy.regular.s.fontSize};
      line-height: ${({ theme }) => theme.typography.bodycopy.regular.s.lineHeight};
    }
  }
`;

export const SecondaryTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.secondary};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  font-size: ${({ theme }) => theme.typography.secondary.xl.fontSize};
  line-height: ${({ theme }) => theme.typography.secondary.xl.lineHeight};
  letter-spacing: 0.1px;
  vertical-align: bottom;
  color: ${({ theme }) => theme.palette.white};
  margin: 2rem 0 1.5rem;
  text-align: left;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.typography.secondary.l.fontSize};
    line-height: ${({ theme }) => theme.typography.secondary.l.lineHeight};
    margin: 1.5rem 0 1rem;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.typography.secondary.m.fontSize};
    line-height: ${({ theme }) => theme.typography.secondary.m.lineHeight};
    margin: 1.5rem 0 1rem;
  }
`;


export const TellUsMore = styled.h3`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  font-size: ${({ theme }) => theme.typography.quaternary.bold.xl.fontSize};
  line-height: ${({ theme }) => theme.typography.quaternary.bold.xl.lineHeight};
  letter-spacing: 0;
  vertical-align: bottom;
  color: ${({ theme }) => theme.palette.white};
  margin: 2rem 0 1rem;
`;

export const TellUsMoreContent = styled.div`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: ${({ theme }) => theme.fontWeights.normal};
  font-size: ${({ theme }) => theme.typography.bodycopy.regular.xl.fontSize};
  line-height: ${({ theme }) => theme.typography.bodycopy.regular.xl.lineHeight};
  letter-spacing: 0;
  vertical-align: middle;
  color: ${({ theme }) => theme.palette.white} !important;

  & > * {
    color: ${({ theme }) => theme.palette.white} !important;
  }

  p {
    font-family: ${({ theme }) => theme.fonts.primary};
    font-weight: ${({ theme }) => theme.fontWeights.normal};
    font-size: ${({ theme }) => theme.typography.bodycopy.regular.xl.fontSize};
    line-height: ${({ theme }) => theme.typography.bodycopy.regular.xl.lineHeight};
    letter-spacing: 0;
    vertical-align: middle;
    color: ${({ theme }) => theme.palette.white} !important;
    margin-bottom: 1.5rem;
  }

  p:last-child {
    margin-bottom: 0;
  }

  div,
  span {
    color: ${({ theme }) => theme.palette.white} !important;
  }

  ul,
  ol,
  li {
    color: ${({ theme }) => theme.palette.white} !important;
  }

  a {
    color: ${({ theme }) => theme.palette.white} !important;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    color: ${({ theme }) => theme.palette.white} !important;
  }

  strong,
  em,
  b,
  i {
    color: ${({ theme }) => theme.palette.white} !important;
  }

  [class*="portabletext"] {
    color: ${({ theme }) => theme.palette.white} !important;

    * {
      color: ${({ theme }) => theme.palette.white} !important;
    }
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    font-size: ${({ theme }) => theme.typography.bodycopy.regular.xl.fontSize};
    line-height: ${({ theme }) => theme.typography.bodycopy.regular.xl.lineHeight};

    p {
      font-size: ${({ theme }) => theme.typography.bodycopy.regular.xl.fontSize};
      line-height: ${({ theme }) => theme.typography.bodycopy.regular.xl.lineHeight};
    }
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) and (max-width: calc(${({ theme }) => theme.breakpoints.desktop} - 1px)) {
    font-size: ${({ theme }) => theme.typography.bodycopy.regular.l.fontSize};
    line-height: ${({ theme }) => theme.typography.bodycopy.regular.l.lineHeight};

    p {
      font-size: ${({ theme }) => theme.typography.bodycopy.regular.l.fontSize};
      line-height: ${({ theme }) => theme.typography.bodycopy.regular.l.lineHeight};
    }
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) and (max-width: calc(${({ theme }) => theme.breakpoints.tablet} - 1px)) {
    font-size: ${({ theme }) => theme.typography.bodycopy.regular.m.fontSize};
    line-height: ${({ theme }) => theme.typography.bodycopy.regular.m.lineHeight};

    p {
      font-size: ${({ theme }) => theme.typography.bodycopy.regular.m.fontSize};
      line-height: ${({ theme }) => theme.typography.bodycopy.regular.m.lineHeight};
    }
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.typography.bodycopy.regular.s.fontSize};
    line-height: ${({ theme }) => theme.typography.bodycopy.regular.s.lineHeight};

    p {
      font-size: ${({ theme }) => theme.typography.bodycopy.regular.s.fontSize};
      line-height: ${({ theme }) => theme.typography.bodycopy.regular.s.lineHeight};
    }
  }
`;

export const RelatedProjectsSection = styled.section`
  background:${({ theme }) => theme.palette.lime};
  padding: 4rem 5.5rem;
  margin-top: 4rem;
  border-radius: 24px 24px 0 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 3rem 1rem;
    border-radius: 16px 16px 0 0;
  }
`;

export const RelatedProjectsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0 -2rem 3rem 0;
  padding-right: 2rem;
  width: calc(100% + 2rem);

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin: 0 -1rem 2rem 0;
    padding-right: 1rem;
    width: calc(100% + 1rem);
  }
`;

export const RelatedProjectsTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.secondary};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  font-size: ${({ theme }) => theme.typography.secondary.xl.fontSize};
  line-height: ${({ theme }) => theme.typography.secondary.xl.lineHeight};
  letter-spacing: 0.1px;
  color: ${({ theme }) => theme.palette.shades.shade2};
  margin: 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.typography.secondary.l.fontSize};
    line-height: ${({ theme }) => theme.typography.secondary.l.lineHeight};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.typography.secondary.m.fontSize};
    line-height: ${({ theme }) => theme.typography.secondary.m.lineHeight};
  }
`;


export const NavigationArrows = styled.div`
  display: flex;
  gap: 0.5rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
`;

export const NavArrow = styled.button`
  background: ${({ theme }) => theme.palette.black};
  border: none;
  color: ${({ theme }) => theme.palette.white};
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: opacity 0.2s ease;

  &:hover:not(:disabled) {
    opacity: 0.8;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  svg {
    width: 20px;
    height: 20px;
    stroke: ${({ theme }) => theme.palette.white};
  }
`;

export const RelatedProjectsContent = styled.div`
  max-width: 1440px;
  margin: 0 auto;
`;

export const RelatedProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;

  
  
  a h3,
  a p {
    color: ${({ theme }) => theme.palette.shades.shade2} !important;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: flex;
    flex-direction: row;
    overflow-x: auto;
    overflow-y: hidden;
    -webkit-overflow-scrolling: touch;
    scroll-snap-type: x proximity;
    gap: 1.5rem;
    scrollbar-width: thin;
    padding-right: 1rem;

    
    &::-webkit-scrollbar {
      height: 8px;
    }

    &::-webkit-scrollbar-track {
      background: transparent;
    }

    &::-webkit-scrollbar-thumb {
      background: rgba(0, 0, 0, 0.2);
      border-radius: 4px;
    }

    
    > * {
      flex: 0 0 auto;
      min-width: 280px;
      scroll-snap-align: start;
    }

    @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
      gap: 1rem;
      padding-right: 1rem;

      > * {
        min-width: 85%;
        max-width: 85%;
      }
    }
  }
`;

export const SeeMoreWrapper = styled.div`
  margin: 2rem -2rem 0 0;
  padding-right: 2rem;
  display: flex;
  justify-content: flex-end;
  width: calc(100% + 2rem);

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin: 2rem -1rem 0 0;
    padding-right: 1rem;
    width: calc(100% + 1rem);
  }
`;
