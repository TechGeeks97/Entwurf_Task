"use client";

import Link from "next/link";
import styled from "styled-components";
import { Button } from "@/components/ui/Button";

export const NavContainer = styled.header`
  background: ${({ theme }) => theme.palette.shades.shade2};
  padding: 1rem 2rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 1rem;
  }
`;

export const NavContent = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const LogoLink = styled(Link)`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${({ theme }) => theme.palette.white};
  text-decoration: none;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.palette.primary};
  }
`;

export const DesktopNav = styled.nav`
  display: flex;
  gap: 2rem;
  align-items: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: none;
  }
`;

export const NavList = styled.ul`
  display: flex;
  gap: 2rem;
  align-items: center;
  list-style: none;
  margin: 0;
  padding: 0;
`;

export const NavItem = styled.li`
  display: flex;
  align-items: center;
`;

export const NavLink = styled(Link)<{ $active?: boolean }>`
  color: ${({ theme, $active }) => ($active ? theme.palette.lime : theme.palette.white)};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-weight: ${({ theme }) => theme.fontWeights.normal};
  font-size: ${({ theme }) => theme.typography.quaternary.regular.m.fontSize};
  line-height: 1.375rem;
  transition: color 0.2s ease;
  text-decoration: none;
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.25rem;

  &:hover {
    color: ${({ theme }) => theme.palette.lime};
  }
`;

export const CartIcon = styled.span`
  display: inline-flex;
  align-items: center;
  margin-left: 0.5rem;
`;

export const RegisterButton = styled(Button).attrs(() => ({
  variant: "secondary",
}))`
  background: ${({ theme }) => theme.palette.transparent} !important;
  border: 1px solid ${({ theme }) => theme.palette.white};
  color: ${({ theme }) => theme.palette.white};
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.palette.transparent} !important;
    border-color: ${({ theme }) => theme.palette.lime};
    color: ${({ theme }) => theme.palette.lime};
  }
`;

export const ThemeToggleButton = styled.button`
  background: ${({ theme }) => theme.palette.transparent} !important;
  border: 1px solid ${({ theme }) => theme.palette.white};
  color: ${({ theme }) => theme.palette.white};
  padding: 0.5rem;
  font-size: 1rem;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.palette.transparent} !important;
    border-color: ${({ theme }) => theme.palette.lime};
    color: ${({ theme }) => theme.palette.white};
  }
`;

export const MobileNavIcons = styled.div`
  display: none;
  gap: 1rem;
  align-items: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: flex;
  }
`;

export const MobileIconButton = styled.button`
  background: ${({ theme }) => theme.palette.transparent} !important;
  border: none;
  color: ${({ theme }) => theme.palette.white};
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s ease;
  width: 32px;
  height: 32px;

  svg {
    color: ${({ theme }) => theme.palette.white};
    stroke: ${({ theme }) => theme.palette.white};
  }

  &:hover {
    background: ${({ theme }) => theme.palette.transparent} !important;
    color: ${({ theme }) => theme.palette.white};
    opacity: 0.8;

    svg {
      color: ${({ theme }) => theme.palette.white};
      stroke: ${({ theme }) => theme.palette.white};
    }
  }
`;

