"use client";

import styled from "styled-components";

// ==================== Types ====================
interface IconProps {
  size?: number;
  "aria-label"?: string;
  "aria-hidden"?: boolean;
}

// ==================== Styled Components ====================
const IconWrapper = styled.svg<{ $size: number }>`
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  flex-shrink: 0;
`;

// ==================== Icon Components ====================
export function ChevronDownIcon({ size = 12, "aria-label": ariaLabel, "aria-hidden": ariaHidden }: IconProps) {
  return (
    <IconWrapper
      $size={size}
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={ariaLabel}
      aria-hidden={ariaHidden ?? true}
    >
      <path
        d="M3 4.5L6 7.5L9 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </IconWrapper>
  );
}

export function ShareIcon({ size = 20, "aria-label": ariaLabel, "aria-hidden": ariaHidden }: IconProps) {
  return (
    <IconWrapper
      $size={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-label={ariaLabel}
      aria-hidden={ariaHidden ?? true}
    >
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </IconWrapper>
  );
}

export function GlobeIcon({ size = 20, "aria-label": ariaLabel, "aria-hidden": ariaHidden }: IconProps) {
  return (
    <IconWrapper
      $size={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-label={ariaLabel}
      aria-hidden={ariaHidden ?? true}
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </IconWrapper>
  );
}

export function ArrowLeftIcon({ size = 24, "aria-label": ariaLabel, "aria-hidden": ariaHidden }: IconProps) {
  return (
    <IconWrapper
      $size={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-label={ariaLabel}
      aria-hidden={ariaHidden ?? true}
    >
      <polyline points="15 18 9 12 15 6" />
    </IconWrapper>
  );
}

export function ArrowRightIcon({ size = 24, "aria-label": ariaLabel, "aria-hidden": ariaHidden }: IconProps) {
  return (
    <IconWrapper
      $size={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-label={ariaLabel}
      aria-hidden={ariaHidden ?? true}
    >
      <polyline points="9 18 15 12 9 6" />
    </IconWrapper>
  );
}

export function HamburgerIcon({ size = 24, "aria-label": ariaLabel, "aria-hidden": ariaHidden }: IconProps) {
  return (
    <IconWrapper
      $size={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-label={ariaLabel}
      aria-hidden={ariaHidden ?? true}
    >
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="6" x2="18" y2="6" />
      <line x1="3" y1="18" x2="15" y2="18" />
    </IconWrapper>
  );
}

export function ProfileIcon({ size = 24, "aria-label": ariaLabel, "aria-hidden": ariaHidden }: IconProps) {
  return (
    <IconWrapper
      $size={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-label={ariaLabel}
      aria-hidden={ariaHidden ?? true}
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </IconWrapper>
  );
}


