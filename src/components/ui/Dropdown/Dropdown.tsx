"use client";

import { useRef, useEffect, useState } from "react";
import { DropdownContainer, DropdownButton, DropdownMenu, DropdownMenuItem } from "./Dropdown.styles";
import { ChevronIcon } from "./ChevronIcon";

// ==================== Types ====================
export interface DropdownOption<T extends string = string> {
  value: T;
  label: string;
}

interface DropdownProps<T extends string = string> {
  options: DropdownOption<T>[];
  value: T;
  onChange: (value: T) => void;
  placeholder?: string;
  getLabel?: (value: T) => string;
  disabled?: boolean;
  "aria-label"?: string;
}

// ==================== Component ====================
export function Dropdown<T extends string = string>({
  options,
  value,
  onChange,
  placeholder = "Select...",
  getLabel,
  disabled = false,
  "aria-label": ariaLabel,
}: DropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentLabel =
    getLabel?.(value) || options.find((opt) => opt.value === value)?.label || placeholder;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("touchstart", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (optionValue: T) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <DropdownContainer ref={containerRef}>
      <DropdownButton
        type="button"
        $isOpen={isOpen}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        data-open={isOpen}
      >
        <span>{currentLabel}</span>
        <ChevronIcon />
      </DropdownButton>
      <DropdownMenu role="listbox" $isOpen={isOpen} aria-label={ariaLabel}>
        {options.map((option) => (
          <li key={option.value} role="option" aria-selected={option.value === value}>
            <DropdownMenuItem
              type="button"
              $isActive={option.value === value}
              onClick={() => handleSelect(option.value)}
            >
              {option.label}
            </DropdownMenuItem>
          </li>
        ))}
      </DropdownMenu>
    </DropdownContainer>
  );
}


