"use client";

import styled from "styled-components";

export const FooterContainer = styled.footer`
  width: 100%;
  background: ${({ theme }) => theme.palette.black};
  padding: 4.5rem 3rem 2rem;
  color: ${({ theme }) => theme.palette.shades.shade4};
  overflow-x: hidden;
  box-sizing: border-box;

  @media (max-width: 64rem) {
    padding: 3.5rem 2rem 2rem;
    overflow-x: hidden;
  }

  @media (max-width: 40rem) {
    padding: 3rem 1.5rem 1.5rem;
    overflow-x: hidden;
    
    min-height: 56dvh;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }

  @media (max-width: 30rem) {
    padding: 2rem 1rem 1rem;
    overflow-x: hidden;

    min-height: 59dvh;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }

  @media (max-width: 22.5rem) {
    padding: 1.5rem 0.875rem 0.875rem;
    overflow-x: hidden;

    min-height: 57dvh;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }
`;

export const FooterContent = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 16.25rem 1fr; 
  gap: 24rem;
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 64rem) { 
    gap: 1rem;
    grid-template-columns: 12rem 1fr;
  }

  @media (max-width: 40rem) { 
    grid-template-columns: auto 1fr; 
    gap: 2rem;
  }

  @media (max-width: 30rem) { 
    gap: 1.5rem;
  }
`;

export const LogoSection = styled.div`
  display: flex;
  width: 16.25rem;
  align-items: flex-start;

  @media (max-width: 64rem) { 
    width: 10rem;
  }

  @media (max-width: 40rem) {
    width: auto;
    min-width: 4rem;
  }
`;

export const LogoXSVG = styled.svg`
  height: 100%;
  min-height: 7.5rem;
  color: ${({ theme }) => theme.palette.shades.shade3};

  @media (max-width: 64rem) { 
    width: 5.5rem;
    height: 5.5rem;
    min-height: auto;
  }

  @media (max-width: 40rem) {
    width: 4rem;
    height: 4rem;
    min-height: auto;
  }

  @media (max-width: 30rem) {
    width: 3.5rem;
    height: 3.5rem;
  }
`;

export const RightSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
  width: max-content;
  justify-self: end;

  @media (max-width: 64rem) { 
    width: 100%;
    max-width: 100%;
    justify-self: end;
  }

  @media (max-width: 40rem) {
    width: 100%;
    justify-self: end;
    gap: 2rem;
  }
`;

export const NewsletterSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1.25rem;

  @media (max-width: 64rem) { 
    width: 100%;
    gap: 1rem;
  }

  @media (max-width: 40rem) {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
    width: 100%;
  }
`;

export const NewsletterText = styled.span`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: ${({ theme }) => theme.fontWeights.normal};
  font-size: ${({ theme }) => theme.typography.bodycopy.regular.xs.fontSize};
  line-height: ${({ theme }) => theme.typography.bodycopy.regular.xs.lineHeight};
  color: ${({ theme }) => theme.palette.shades.shade4};
  white-space: nowrap;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.typography.bodycopy.regular.m.fontSize};
    line-height: ${({ theme }) => theme.typography.bodycopy.regular.m.lineHeight};
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    font-size: ${({ theme }) => theme.typography.bodycopy.regular.l.fontSize};
    line-height: ${({ theme }) => theme.typography.bodycopy.regular.l.lineHeight};
  }

  @media (min-width: 1600px) {
    font-size: ${({ theme }) => theme.typography.bodycopy.regular.xl.fontSize};
    line-height: ${({ theme }) => theme.typography.bodycopy.regular.xl.lineHeight};
  }

  @media (max-width: 64rem) { 
    white-space: normal;
  }

  @media (max-width: 40rem) {
    white-space: normal;
    width: 100%;
    font-size: ${({ theme }) => theme.typography.bodycopy.regular.s.fontSize};
    line-height: ${({ theme }) => theme.typography.bodycopy.regular.s.lineHeight};
  }
`;

export const NewsletterForm = styled.form`
  display: flex;
  gap: 0.75rem;
  width: 100%;
  align-items: stretch;

  input {
    flex: 1;
    min-width: 0;
    max-width: 100%;
  }

  @media (max-width: 64rem) { 
    width: 100%;
    max-width: 100%;

    input {
      min-width: 0;
      max-width: 100%;
      flex: 1;
    }
  }

  @media (max-width: 40rem) {
    width: 100%;
    gap: 0.5rem;

    input {
      flex: 1;
      min-width: 0;
      max-width: 100%;
      font-size: 0.8125rem;
    }
  }
`;


export const JoinButton = styled.button`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: ${({ theme }) => theme.fontWeights.normal};
  font-size: 0.75rem;
  line-height: 0.75rem;
  background: transparent;
  border: none;
  color: white;
  cursor: pointer;
  padding: 0.6rem 1rem;
  white-space: nowrap;
  transition: opacity 0.2s;
  display: inline-block;
  flex-shrink: 0;

  &:hover {
    opacity: 0.8;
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

  @media (max-width: 40rem) {
    padding: 0.6rem 1.25rem;
    font-size: ${({ theme }) => theme.typography.quinary.s.fontSize};
    line-height: ${({ theme }) => theme.typography.quinary.s.fontSize};
    
    &:hover {
      opacity: 0.8;
    }
  }
`;

export const NavLinksSection = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  width: 100%;
  column-gap: 1.25rem;
  box-sizing: border-box;

  @media (max-width: 64rem) { 
    column-gap: 0.75rem;
  }

  @media (max-width: 40rem) {
    grid-template-columns: 1fr 1fr 1fr; 
    column-gap: 0.75rem;
  }

  @media (max-width: 30rem) {
    column-gap: 0.5rem;
  }
`;

export const NavColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  align-items: flex-start;
  text-align: left;

  @media (max-width: 40rem) {
    gap: 0.5rem;
  }
`;

export const NavLink = styled.a`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: ${({ theme }) => theme.fontWeights.normal};
  font-size: ${({ theme }) => theme.typography.quinary.xs.fontSize};
  line-height: ${({ theme }) => theme.typography.quinary.xs.fontSize};
  letter-spacing: -0.06px;
  color: rgba(255, 255, 255, 0.6);
  text-decoration: none;
  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.palette.lime};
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

  @media (max-width: 40rem) {
    font-size: ${({ theme }) => theme.typography.quinary.s.fontSize};
    line-height: ${({ theme }) => theme.typography.quinary.s.fontSize};
  }
`;


export const BottomSection = styled.div`
  margin-top: auto;
  padding-top: 1.75rem;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;

  @media (max-width: 64rem) { 
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }

  @media (max-width: 40rem) {
    gap: 0.75rem;
    padding-top: 1.25rem;
  }
`;

export const LegalLinks = styled.div`
  display: flex;
  gap: 2rem;
  flex-wrap: nowrap;

  @media (max-width: 64rem) { 
    gap: 1rem;
    flex-wrap: nowrap;
  }

  @media (max-width: 40rem) {
    gap: 1rem;
    flex-wrap: nowrap;
  }

  @media (max-width: 30rem) {
    gap: 0.75rem;
    flex-wrap: wrap;
  }
`;

export const LegalLink = styled.a`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: ${({ theme }) => theme.fontWeights.normal};
  font-size: ${({ theme }) => theme.typography.quinary.xs.fontSize};
  line-height: ${({ theme }) => theme.typography.quinary.xs.fontSize};
  letter-spacing: -0.06px;
  color: rgba(255, 255, 255, 0.5);
  text-decoration: none;
  transition: color 0.2s;
  white-space: nowrap;

  &:hover {
    color: ${({ theme }) => theme.palette.lime};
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

  @media (max-width: 40rem) {
    font-size: ${({ theme }) => theme.typography.quinary.s.fontSize};
    line-height: ${({ theme }) => theme.typography.quinary.s.fontSize};
  }
`;

export const BuiltWith = styled.span`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: ${({ theme }) => theme.fontWeights.normal};
  font-size: ${({ theme }) => theme.typography.quinary.xs.fontSize};
  line-height: ${({ theme }) => theme.typography.quinary.xs.fontSize};
  letter-spacing: -0.06px;
  color: rgba(255, 255, 255, 0.45);

  a {
    text-decoration: underline;
    color: inherit;
    transition: opacity 0.2s;
    
    &:hover {
      opacity: 0.8;
    }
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

  @media (max-width: 40rem) {
    text-align: left;
    font-size: ${({ theme }) => theme.typography.quinary.s.fontSize};
    line-height: ${({ theme }) => theme.typography.quinary.s.fontSize};
    width: 100%;
  }
`;
