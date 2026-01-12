
export type SortOption = "latest" | "oldest" | "title";

export interface FilterState {
  category: string;
  sort: SortOption;
  page: number;
}


