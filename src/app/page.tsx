import { Metadata } from "next";
import { client } from "@/lib/sanity";
import { projectsQuery, categoriesQuery } from "@/lib/sanity.queries";
import { ProjectPreview } from "@/types/project";
import { SortOption } from "@/types/filters";
import { Layout } from "@/components/layout";
import { HomePageContent } from "@/features/projects/components/HomePageContent";

export const metadata: Metadata = {
  title: "All Syncs | TRX",
  description: "View our portfolio of creative projects",
};

interface HomeProps {
  searchParams: Promise<{
    category?: string;
    sort?: SortOption;
    page?: string;
  }>;
}

async function getProjects(
  category?: string,
  sortBy: SortOption = "latest"
): Promise<ProjectPreview[]> {
  const query = projectsQuery(category, sortBy);
  const params: { category?: string } = {};
  
  if (category && category !== "all") {
    params.category = category;
  }

  return await client.fetch<ProjectPreview[]>(query, params);
}

async function getCategories(): Promise<string[]> {
  return await client.fetch<string[]>(categoriesQuery);
}

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const category = params.category || "all";
  const sortBy = params.sort || "latest";
  
  const [projects, categories] = await Promise.all([
    getProjects(category !== "all" ? category : undefined, sortBy),
    getCategories(),
  ]);

  return (
    <Layout >
      <HomePageContent 
        projects={projects} 
        categories={categories}
        currentCategory={category}
        currentSort={sortBy}
      />
    </Layout>
  );
}
