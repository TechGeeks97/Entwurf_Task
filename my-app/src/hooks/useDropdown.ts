import { useState, useEffect, useRef, RefObject } from "react";

interface UseDropdownReturn {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  toggle: () => void;
  containerRef: RefObject<HTMLDivElement | null>;
}


export function useDropdown(initialState = false): UseDropdownReturn {
  const [isOpen, setIsOpen] = useState(initialState);
  const containerRef = useRef<HTMLDivElement>(null);

  const toggle = () => setIsOpen((prev) => !prev);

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

  return {
    isOpen,
    setIsOpen,
    toggle,
    containerRef,
  };
}


