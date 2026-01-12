"use client";

import { useState, useEffect } from "react";
import { ProjectPreview } from "@/types/project";
import { Card } from "@/features/projects/components/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/Icon";
import {
  RelatedProjectsSection,
  RelatedProjectsHeader,
  RelatedProjectsTitle,
  NavigationArrows,
  NavArrow,
  RelatedProjectsGrid,
  SeeMoreButton,
  SeeMoreWrapper,
} from "@/app/projects/[slug]/ProjectDetailPage.styles";

interface RelatedProjectsProps {
  projects: ProjectPreview[];
}

const ITEMS_PER_VIEW = 3;
const TABLET_BREAKPOINT = 1024;

export function RelatedProjects({ projects }: RelatedProjectsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTabletOrSmaller, setIsTabletOrSmaller] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsTabletOrSmaller(window.innerWidth <= TABLET_BREAKPOINT);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const totalItems = projects.length;
  const maxIndex = Math.max(0, totalItems - ITEMS_PER_VIEW);

  const displayedProjects = isTabletOrSmaller
    ? projects
    : projects.slice(currentIndex, currentIndex + ITEMS_PER_VIEW);

  const handlePrevious = () => {
    setCurrentIndex((prev) => Math.max(0, prev - ITEMS_PER_VIEW));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => {
      const nextIndex = prev + ITEMS_PER_VIEW;
      if (nextIndex >= totalItems) {
        return prev;
      }
      return Math.min(nextIndex, maxIndex);
    });
  };

  const canGoPrevious = currentIndex > 0;
  const canGoNext = currentIndex + ITEMS_PER_VIEW < totalItems;

  return (
    <RelatedProjectsSection>
      <RelatedProjectsHeader>
        <RelatedProjectsTitle>Our work</RelatedProjectsTitle>
        <NavigationArrows role="group" aria-label="Navigate projects">
          <NavArrow
            type="button"
            aria-label="Previous projects"
            onClick={handlePrevious}
            disabled={!canGoPrevious}
          >
            <ArrowLeftIcon size={24} />
          </NavArrow>
          <NavArrow
            type="button"
            aria-label="Next projects"
            onClick={handleNext}
            disabled={!canGoNext}
          >
            <ArrowRightIcon size={24} />
          </NavArrow>
        </NavigationArrows>
      </RelatedProjectsHeader>
      <RelatedProjectsGrid role="list">
        {displayedProjects.length > 0 ? (
          displayedProjects.map((projectItem) => (
            <Card key={projectItem._id} project={projectItem} />
          ))
        ) : (
          <EmptyState message="No projects available" />
        )}
      </RelatedProjectsGrid>
      <SeeMoreWrapper>
        <SeeMoreButton href="/">See more work →</SeeMoreButton>
      </SeeMoreWrapper>
    </RelatedProjectsSection>
  );
}

