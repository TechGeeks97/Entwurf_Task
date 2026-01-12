import { Metadata } from "next";
import { client } from "@/lib/sanity";
import { allProjectsQuery } from "@/lib/sanity.queries";
import { ProjectPreview } from "@/types/project";
import { ProjectCard } from "@/features/projects/components/ProjectCard";
import { Layout } from "@/components/layout";
import {
  ProjectsContainer,
  PageTitle,
  ProjectsGrid,
} from "./ProjectsPage.styles";

export const metadata: Metadata = {
  title: "Projects | TRX",
  description: "View our portfolio of creative projects",
};

async function getProjects(): Promise<ProjectPreview[]> {
  return await client.fetch<ProjectPreview[]>(allProjectsQuery);
}

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <Layout>
      <ProjectsContainer>
        <PageTitle>Our Work</PageTitle>
        <ProjectsGrid>
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </ProjectsGrid>
      </ProjectsContainer>
    </Layout>
  );
}
