"use client";

import { useEffect } from "react";
import { PaginationContainer, PaginationButton } from "./Pagination.styles";
import { getVisiblePages } from "@/utils/pagination";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  maxVisiblePages?: number;
  scrollToTop?: boolean;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  maxVisiblePages = 5,
  scrollToTop = true,
}: PaginationProps) {
  useEffect(() => {
    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [currentPage, scrollToTop]);

  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  const handleFirst = () => {
    if (currentPage !== 1) {
      onPageChange(1);
    }
  };

  const handleLast = () => {
    if (currentPage !== totalPages) {
      onPageChange(totalPages);
    }
  };

  const visiblePages = getVisiblePages(currentPage, totalPages, maxVisiblePages);

  if (totalPages <= 1) {
    return null;
  }

  return (
    <PaginationContainer>
      <PaginationButton
        onClick={handleFirst}
        disabled={currentPage === 1}
        aria-label="First page"
      >
        «
      </PaginationButton>
      <PaginationButton
        onClick={handlePrevious}
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        ‹
      </PaginationButton>
      {visiblePages.map((page) => (
        <PaginationButton
          key={page}
          $active={currentPage === page}
          onClick={() => onPageChange(page)}
          aria-label={`Page ${page}`}
          aria-current={currentPage === page ? "page" : undefined}
        >
          {page}
        </PaginationButton>
      ))}
      <PaginationButton
        onClick={handleNext}
        disabled={currentPage === totalPages}
        aria-label="Next page"
      >
        ›
      </PaginationButton>
      <PaginationButton
        onClick={handleLast}
        disabled={currentPage === totalPages}
        aria-label="Last page"
      >
        »
      </PaginationButton>
    </PaginationContainer>
  );
}


