"use client";

import Link from "next/link";
import Image from "next/image";
import { ProjectPreview } from "@/types/project";
import { urlFor } from "@/lib/sanity";
import {
  CardContainer,
  ImageWrapper,
  StyledImage,
  HoverOverlay,
  OverlayContent,
  OverlayTitle,
  OverlayCategory,
  OverlayDescription,
  ArrowIconWrapper,
  LArrowIcon,
  CardContent,
  ProjectTitle,
  ClientName,
} from "./Card.styles";

export interface CardProps {
  project: ProjectPreview;
}

export function Card({ project }: CardProps) {
  const imageUrl = project.coverImage
    ? urlFor(project.coverImage).width(800).height(600).url()
    : null;

  const truncatedDescription = project.shortDescription
    ? project.shortDescription.length > 150
      ? `${project.shortDescription.substring(0, 150)}...`
      : project.shortDescription
    : "";

  return (
    <CardContainer
      href={`/projects/${project.slug.current}`}
      aria-label={`View project: ${project.title}`}
    >
      <ImageWrapper>
        {imageUrl ? (
          <>
            <StyledImage
              src={imageUrl}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              style={{ objectFit: "cover" }}
            />
          </>
        ) : (
          <div
            role="img"
            aria-label={`Placeholder for ${project.title}`}
            style={{ width: "100%", minHeight: "300px", background: "#1a1a1a" }}
          />
        )}
        <HoverOverlay>
          <OverlayContent>
            <OverlayTitle>{project.title}</OverlayTitle>
            {project.category && (
              <OverlayCategory>{project.category}</OverlayCategory>
            )}
            {truncatedDescription && (
              <OverlayDescription>{truncatedDescription}</OverlayDescription>
            )}
          </OverlayContent>
          <ArrowIconWrapper>
            <LArrowIcon
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* L-shaped arrow: horizontal line right, then vertical line down with arrowhead */}
              <path
                d="M5 12H15M15 12V20M11 16L15 20L19 16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </LArrowIcon>
          </ArrowIconWrapper>
        </HoverOverlay>
      </ImageWrapper>
      <CardContent>
        <ProjectTitle>{project.title}</ProjectTitle>
        {project.client && (
          <ClientName aria-label={`Client: ${project.client}`}>{project.client}</ClientName>
        )}
      </CardContent>
    </CardContainer>
  );
}

