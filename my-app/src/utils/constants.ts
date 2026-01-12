
export const ITEMS_PER_PAGE = 6;

export const SORT_OPTIONS = [
  { value: "latest" as const, label: "Latest" },
  { value: "oldest" as const, label: "Oldest" },
  { value: "title" as const, label: "Title A-Z" },
] as const;

export type SortOptionValue = (typeof SORT_OPTIONS)[number]["value"];

export const PAGINATION_MAX_VISIBLE_PAGES = {
  mobile: 3,
  desktop: 5,
} as const;

