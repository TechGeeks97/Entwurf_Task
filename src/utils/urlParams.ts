import { ReadonlyURLSearchParams } from "next/navigation";

export interface FilterParams {
  category?: string;
  sort?: string;
  page?: number;
}

export function buildQueryString(
  currentParams: ReadonlyURLSearchParams,
  updates: FilterParams
): string {
  const params = new URLSearchParams(currentParams.toString());

  if (updates.category !== undefined) {
    if (updates.category === "all" || updates.category === "") {
      params.delete("category");
    } else {
      params.set("category", updates.category);
    }
  }

  if (updates.sort !== undefined) {
    if (updates.sort === "latest" || updates.sort === "") {
      params.delete("sort");
    } else {
      params.set("sort", updates.sort);
    }
  }

  if (updates.page !== undefined) {
    if (updates.page === 1) {
      params.delete("page");
    } else {
      params.set("page", updates.page.toString());
    }
  }

  return params.toString();
}

export function getPageFromParams(searchParams: ReadonlyURLSearchParams, defaultPage = 1): number {
  const pageParam = searchParams.get("page");
  if (pageParam) {
    const page = parseInt(pageParam, 10);
    return page > 0 ? page : defaultPage;
  }
  return defaultPage;
}


