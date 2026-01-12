"use client";

import styled from "styled-components";

interface DropdownButtonProps {
  $isOpen: boolean;
}

interface DropdownMenuProps {
  $isOpen: boolean;
}

interface DropdownMenuItemProps {
  $isActive: boolean;
}

export const DropdownContainer = styled.div`
  position: relative;
  z-index: ${({ theme }) => theme.zIndex.dropdown};
  display: inline-block;
  min-width: 0;
  width: auto;
  max-width: 100%;
  overflow: visible;

  @media (max-width: 480px) {
    flex: 1;
    min-width: 0;
    max-width: 100%;
  }
`;

export const DropdownButton = styled.button.withConfig({
  shouldForwardProp: (prop) => prop !== "$isOpen",
})<DropdownButtonProps>`
  background: ${({ theme }) => theme.palette.shades.shade1};
  border: none;
  color: ${({ theme }) => theme.palette.shades.shade6};
  padding: 0.5rem 0.75rem;
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 0.75rem;
  font-weight: ${({ theme }) => theme.fontWeights.normal};
  line-height: 1rem;
  letter-spacing: 0.04em;
  border-radius: 0.25rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: ${({ theme }) => theme.transitions.base};
  position: relative;
  white-space: nowrap;
  min-width: fit-content;
  height: auto;
  justify-content: space-between;
  box-sizing: border-box;

  span {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &:hover:not(:disabled) {
    opacity: 0.9;
    background: ${({ theme }) => theme.palette.shades.shade1};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  svg {
    width: 12px;
    height: 12px;
    transition: ${({ theme }) => theme.transitions.base};
    flex-shrink: 0;
    color: ${({ theme }) => theme.palette.shades.shade6};
  }

  &[data-open="true"] svg {
    transform: rotate(180deg);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 0.4375rem 0.625rem;
    font-size: 0.8125rem;
    gap: 0.4375rem;

    svg {
      width: 11px;
      height: 11px;
    }
  }

  @media (max-width: 480px) {
    padding: 0.375rem 0.5rem;
    font-size: 0.75rem;
    gap: 0.375rem;

    svg {
      width: 10px;
      height: 10px;
    }
  }
`;

export const DropdownMenu = styled.menu.withConfig({
  shouldForwardProp: (prop) => prop !== "$isOpen",
})<DropdownMenuProps>`
  position: absolute;
  top: calc(100% + 0.5rem);
  left: 0;
  right: auto;
  width: max-content;
  min-width: 100%;
  max-width: calc(100vw - 2rem);
  background: ${({ theme }) => theme.palette.shades.shade1};
  border: 1px solid ${({ theme }) => theme.palette.shades.shade1};
  border-radius: 0.25rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  z-index: ${({ theme }) => theme.zIndex.modal};
  display: ${({ $isOpen }) => ($isOpen ? "flex" : "none")};
  flex-direction: column;
  overflow-x: hidden;
  overflow-y: auto;
  max-height: min(300px, calc(100vh - 200px));
  -webkit-overflow-scrolling: touch;
  margin: 0;
  padding: 0.25rem 0;
  list-style: none;
  box-sizing: border-box;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    top: calc(100% + 0.4375rem);
    padding: 0.1875rem 0;
    max-width: calc(100vw - 1rem);
  }

  @media (max-width: 480px) {
    max-width: calc(100vw - 0.5rem);
  }
`;

export const DropdownMenuItem = styled.button.withConfig({
  shouldForwardProp: (prop) => prop !== "$isActive",
})<DropdownMenuItemProps>`
  background: ${({ theme, $isActive }) =>
    $isActive ? theme.palette.primary : "transparent"};
  color: ${({ theme, $isActive }) =>
    $isActive ? theme.palette.white : theme.palette.shades.shade6};
  padding: 0.625rem 0.75rem;
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 0.75rem;
  font-weight: ${({ theme }) => theme.fontWeights.normal};
  line-height: 1rem;
  letter-spacing: 0.04em;
  border: none;
  cursor: pointer;
  text-align: left;
  transition: ${({ theme }) => theme.transitions.base};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
  min-width: 0;
  max-width: 100%;
  box-sizing: border-box;

  &:hover {
    background: ${({ theme, $isActive }) =>
      $isActive ? theme.palette.primary : theme.palette.shades.shade1};
    color: ${({ theme, $isActive }) =>
      $isActive ? theme.palette.white : theme.palette.shades.shade6};
  }

  &:not(:last-child) {
    border-bottom: 1px solid ${({ theme }) => theme.palette.shades.shade1};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 0.5625rem 0.625rem;
    font-size: 0.8125rem;
  }

  @media (max-width: 480px) {
    padding: 0.5rem 0.5625rem;
    font-size: 0.75rem;
  }
`;


