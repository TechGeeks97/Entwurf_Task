"use client";

import Link from "next/link";
import Image from "next/image";
import { ProjectPreview } from "@/types/project";
import { urlFor } from "@/lib/sanity";
import {
  CardContainer,
  ImageWrapper,
  StyledImage,
  CardContent,
  CardCategory,
  CardClient,
  CardTitle,
  CardDescription,
} from "./ProjectCard.styles";

interface ProjectCardProps {
  project: ProjectPreview;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const imageUrl = project.coverImage
    ? urlFor(project.coverImage).width(800).height(450).url()
    : null;

  return (
    <CardContainer href={`/projects/${project.slug.current}`}>
      <ImageWrapper>
        {imageUrl ? (
          <StyledImage
            src={imageUrl}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div style={{ width: "100%", height: "100%", background: "#e5e5e5" }} />
        )}
      </ImageWrapper>
      <CardContent>
        {project.category && <CardCategory>{project.category}</CardCategory>}
        {project.client && <CardClient>{project.client}</CardClient>}
        <CardTitle>{project.title}</CardTitle>
        <CardDescription>{project.shortDescription}</CardDescription>
      </CardContent>
    </CardContainer>
  );
}


