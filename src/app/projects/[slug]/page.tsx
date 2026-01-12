import { Metadata } from "next";
import { PortableText } from "@portabletext/react";
import { client } from "@/lib/sanity";
import {
  projectBySlugQuery,
  projectSlugsQuery,
  projectsQuery,
} from "@/lib/sanity.queries";
import { Project, ProjectPreview } from "@/types/project";
import { urlFor } from "@/lib/sanity";
import { Layout } from "@/components/layout";
import {
  ProjectContainer,
  HeroSection,
  HeroImage,
  ContentSection,
  ContentGrid,
  LeftColumn,
  RightColumn,
  Title,
  MetadataInfo,
  MetadataText,
  ClientName,
  DateText,
  CategoryAndIconsWrapper,
  CategoryButton,
  IconButtons,
  IconButton,
  BodyContent,
  SecondaryTitle,
  SecondaryContentWrapper,
  SecondaryBodyContent,
  TellUsMore,
  TellUsMoreContent,
  ShortDescription,
} from "./ProjectDetailPage.styles";
import { ShareIcon, GlobeIcon } from "@/components/ui/Icon";
import { RelatedProjects } from "@/components/RelatedProjects";
import { formatProjectDate } from "@/utils/date";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await client.fetch<{ slug: string }[]>(projectSlugsQuery);
  return slugs.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await client.fetch<Project>(projectBySlugQuery, { slug });

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | TRX`,
    description: project.shortDescription,
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      images: project.coverImage
        ? [
            {
              url: urlFor(project.coverImage).width(1200).height(630).url() || "",
            },
          ]
        : [],
    },
  };
}

async function getProject(slug: string): Promise<Project | null> {
  try {
    return await client.fetch<Project>(projectBySlugQuery, { slug });
  } catch (error) {
    console.error("Error fetching project:", error);
    return null;
  }
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    return (
      <Layout>
        <ProjectContainer>
          <ContentSection>
            <ContentGrid>
              <LeftColumn>
                <Title>Project Not Found</Title>
              </LeftColumn>
              <RightColumn>
                <BodyContent>
                  <p>The project you&apos;re looking for doesn&apos;t exist.</p>
                </BodyContent>
              </RightColumn>
            </ContentGrid>
          </ContentSection>
        </ProjectContainer>
      </Layout>
    );
  }

  const imageUrl = project.coverImage
    ? urlFor(project.coverImage).width(1200).height(514).url()
    : null;

  const allProjectsQuery = projectsQuery(undefined, "latest");
  const allProjects = await client.fetch<ProjectPreview[]>(allProjectsQuery);

  const formattedDate = formatProjectDate(project.date);

  return (
    <Layout>
      <ProjectContainer>
        <HeroSection>
          {imageUrl && (
            <HeroImage
              src={imageUrl}
              alt={project.title}
              width={1440}
              height={600}
              priority
              sizes="100vw"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          )}
        </HeroSection>
        <ContentSection>
          <ContentGrid>
            <LeftColumn>
              <Title>{project.title}</Title>
              <MetadataInfo>
                {project.client && (
                  <MetadataText>
                    Client: <ClientName>{project.client}</ClientName>
                  </MetadataText>
                )}
                {formattedDate && (
                  <MetadataText>
                    <DateText>{formattedDate}</DateText>
                  </MetadataText>
                )}
              </MetadataInfo>
              <CategoryAndIconsWrapper>
                {project.category && (
                  <CategoryButton>{project.category}</CategoryButton>
                )}
                <IconButtons role="group" aria-label="Project actions">
                  <IconButton type="button" aria-label="Share project">
                    <ShareIcon size={20} />
                  </IconButton>
                  <IconButton type="button" aria-label="View external link">
                    <GlobeIcon size={20} />
                  </IconButton>
                </IconButtons>
              </CategoryAndIconsWrapper>
            </LeftColumn>
            <RightColumn>
              <BodyContent>
                {project.shortDescription && (
                  <ShortDescription>{project.shortDescription}</ShortDescription>
                )}
              </BodyContent>
            </RightColumn>
          </ContentGrid>
          {project.secondaryTitle && project.secondaryBody && (
            <SecondaryContentWrapper>
              <SecondaryTitle>{project.secondaryTitle}</SecondaryTitle>
              <SecondaryBodyContent>
                <PortableText value={project.secondaryBody} />
              </SecondaryBodyContent>
            </SecondaryContentWrapper>
          )}
          {project.tellUsMore && (
            <SecondaryContentWrapper>
              <TellUsMore>Tell Us More</TellUsMore>
              <TellUsMoreContent>
                <PortableText value={project.tellUsMore} />
              </TellUsMoreContent>
            </SecondaryContentWrapper>
          )}
        </ContentSection>
        <RelatedProjects projects={allProjects} />
      </ProjectContainer>
    </Layout>
  );
}
