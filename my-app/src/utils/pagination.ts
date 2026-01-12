export function calculateTotalPages(totalItems: number, itemsPerPage: number): number {
  return Math.ceil(totalItems / itemsPerPage);
}

export function getStartIndex(currentPage: number, itemsPerPage: number): number {
  return (currentPage - 1) * itemsPerPage;
}

export function getEndIndex(currentPage: number, itemsPerPage: number): number {
  return getStartIndex(currentPage, itemsPerPage) + itemsPerPage;
}

export function getPaginatedItems<T>(items: T[], currentPage: number, itemsPerPage: number): T[] {
  const startIndex = getStartIndex(currentPage, itemsPerPage);
  const endIndex = getEndIndex(currentPage, itemsPerPage);
  return items.slice(startIndex, endIndex);
}

export function getVisiblePages(
  currentPage: number,
  totalPages: number,
  maxVisiblePages: number
): number[] {
  if (totalPages <= maxVisiblePages) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const half = Math.floor(maxVisiblePages / 2);
  let start = Math.max(1, currentPage - half);
  const end = Math.min(totalPages, start + maxVisiblePages - 1);

  if (end - start < maxVisiblePages - 1) {
    start = Math.max(1, end - maxVisiblePages + 1);
  }

  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

export function getSafePage(currentPage: number, totalPages: number): number {
  if (currentPage > totalPages && totalPages > 0) {
    return 1;
  }
  return currentPage;
}