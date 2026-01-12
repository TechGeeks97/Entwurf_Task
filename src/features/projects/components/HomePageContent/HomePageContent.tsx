"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ProjectPreview } from "@/types/project";
import { SortOption } from "@/types/filters";
import { ITEMS_PER_PAGE, SORT_OPTIONS, PAGINATION_MAX_VISIBLE_PAGES } from "@/utils/constants";
import { buildQueryString, getPageFromParams } from "@/utils/urlParams";
import { calculateTotalPages, getPaginatedItems, getSafePage } from "@/utils/pagination";
import { useMobile } from "@/hooks/useMobile";
import { Dropdown, DropdownOption } from "@/components/ui/Dropdown";
import { EmptyState } from "@/components/ui/EmptyState";
import { Pagination } from "@/components/ui/Pagination";
import {
  HomeContainer,
  PageHeader,
  PageTitle,
  FilterContainer,
} from "./HomePageContent.styles";
import { ProjectsGrid } from "../ProjectsGrid";

interface HomePageContentProps {
  projects: ProjectPreview[];
  categories: string[];
  currentCategory: string;
  currentSort: SortOption;
}

export function HomePageContent({
  projects,
  categories,
  currentCategory,
  currentSort,
}: HomePageContentProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isMobile = useMobile();

  const [currentPage, setCurrentPage] = useState(() => getPageFromParams(searchParams));

  useEffect(() => {
    const pageFromUrl = getPageFromParams(searchParams);
    if (pageFromUrl !== currentPage && pageFromUrl > 0) {
      setCurrentPage(pageFromUrl);
    }
  }, [searchParams, currentPage]);

  useEffect(() => {
    const pageParam = searchParams.get("page");
    if (!pageParam && currentPage !== 1) {
      setCurrentPage(1);
    }
  }, [currentCategory, currentSort, searchParams, currentPage]);

  const totalPages = calculateTotalPages(projects.length, ITEMS_PER_PAGE);
  const displayedProjects = getPaginatedItems(projects, currentPage, ITEMS_PER_PAGE);

  useEffect(() => {
    const safePage = getSafePage(currentPage, totalPages);
    if (safePage !== currentPage) {
      setCurrentPage(safePage);
    }
  }, [totalPages, currentPage]);

  const updateFilters = (updates: { category?: string; sort?: SortOption; page?: number }) => {
    const queryString = buildQueryString(searchParams, updates);
    router.push(queryString ? `/?${queryString}` : "/", { scroll: false });
  };

  const handleCategoryChange = (category: string) => {
    updateFilters({ category, page: 1 });
    setCurrentPage(1);
  };

  const handleSortChange = (sort: SortOption) => {
    updateFilters({ sort, page: 1 });
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    updateFilters({ page });
  };

  const categoryOptions: DropdownOption[] = [
    { value: "all", label: "Styles" },
    ...categories.map((category) => ({ value: category, label: category })),
  ];

  const sortOptions: DropdownOption<SortOption>[] = SORT_OPTIONS.map((option) => ({
    value: option.value,
    label: option.label,
  }));

  const currentCategoryValue = currentCategory === "all" ? "all" : currentCategory;

  return (
    <HomeContainer>
      <PageHeader>
        <PageTitle>All Syncs</PageTitle>
        <FilterContainer>
          <Dropdown
            options={categoryOptions}
            value={currentCategoryValue}
            onChange={handleCategoryChange}
            aria-label="Filter by category"
          />
          <Dropdown
            options={sortOptions}
            value={currentSort}
            onChange={handleSortChange}
            aria-label="Sort projects"
          />
        </FilterContainer>
      </PageHeader>

      {displayedProjects.length > 0 ? (
        <>
          <ProjectsGrid projects={displayedProjects} />
          {totalPages > 1 && (
            <nav aria-label="Projects pagination">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                maxVisiblePages={
                  isMobile ? PAGINATION_MAX_VISIBLE_PAGES.mobile : PAGINATION_MAX_VISIBLE_PAGES.desktop
                }
                scrollToTop
              />
            </nav>
          )}
        </>
      ) : (
        <EmptyState
          message="No projects found"
          description={
            projects.length === 0
              ? "There are no projects available at the moment."
              : "Try adjusting your filters to see more results."
          }
        />
      )}
    </HomeContainer>
  );
}


