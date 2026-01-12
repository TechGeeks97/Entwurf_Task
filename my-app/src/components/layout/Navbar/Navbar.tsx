"use client";

import {
  NavContainer,
  NavContent,
  LogoLink,
  DesktopNav,
  NavList,
  NavItem,
  NavLink,
  CartIcon,
  RegisterButton,
  
  MobileNavIcons,
  MobileIconButton,
} from "./Navbar.styles";
import { HamburgerIcon, ProfileIcon } from "@/components/ui/Icon";
import { useTheme } from "@/contexts/ThemeContext";


export interface NavbarProps {
  activeNav?: string;
}


export function Navbar({ activeNav }: NavbarProps) {
  const { toggleTheme, isDark } = useTheme();

  return (
    <NavContainer role="banner">
      <NavContent>
        <LogoLink href="/" aria-label="TRX Home">
          TRX
        </LogoLink>
        <DesktopNav aria-label="Main navigation">
          <NavList>
            <NavItem>
              <NavLink href="/music">
                Music
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M3 4.5L6 7.5L9 4.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink href="/about" $active={activeNav === "about"}>
                About
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink href="/subscription">Subscription</NavLink>
            </NavItem>
            <NavItem>
              <NavLink href="/contact">Contact</NavLink>
            </NavItem>
            <NavItem>
              <NavLink href="/projects">
                Works
                <CartIcon aria-hidden="true">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 2H4L5.5 10.5H13.5L15 4H4.5M5.5 11.5C4.67 11.5 4 12.17 4 13C4 13.83 4.67 14.5 5.5 14.5C6.33 14.5 7 13.83 7 13C7 12.17 6.33 11.5 5.5 11.5ZM13 11.5C12.17 11.5 11.5 12.17 11.5 13C11.5 13.83 12.17 14.5 13 14.5C13.83 14.5 14.5 13.83 14.5 13C14.5 12.17 13.83 11.5 13 11.5Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </CartIcon>
              </NavLink>
            </NavItem>
          </NavList>
          <RegisterButton type="button">Register/Login</RegisterButton>
          {/* <ThemeToggleButton
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
          >
            {isDark ? "☀️" : "🌙"}
          </ThemeToggleButton> */}
        </DesktopNav>
        <MobileNavIcons>
          <MobileIconButton type="button" aria-label="Open menu">
            <HamburgerIcon />
          </MobileIconButton>
          <MobileIconButton type="button" aria-label="User profile">
            <ProfileIcon />
          </MobileIconButton>
        </MobileNavIcons>
      </NavContent>
    </NavContainer>
  );
}

