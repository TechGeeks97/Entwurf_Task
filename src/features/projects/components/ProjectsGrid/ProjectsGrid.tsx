"use client";

import { ProjectPreview } from "@/types/project";
import { Card } from "../Card";
import { Grid } from "./ProjectsGrid.styles";

interface ProjectsGridProps {
  projects: ProjectPreview[];
}

export function ProjectsGrid({ projects }: ProjectsGridProps) {
  return (
    <Grid role="list">
      {projects.map((project) => (
        <Card key={project._id} project={project} />
      ))}
    </Grid>
  );
}


