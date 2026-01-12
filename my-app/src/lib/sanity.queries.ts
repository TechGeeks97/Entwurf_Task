import { groq } from "next-sanity";

export const projectSlugsQuery = groq`*[_type == "project"]{
  "slug": slug.current
}`;

export const projectBySlugQuery = groq`*[_type == "project" && slug.current == $slug][0]{
  _id,
  title,
  slug,
  shortDescription,
  coverImage,
  client,
  date,
  category,
  secondaryTitle,
  secondaryBody,
  tellUsMore
}`;

export const allProjectsQuery = groq`*[_type == "project"] | order(date desc, title asc){
  _id,
  title,
  slug,
  shortDescription,
  coverImage,
  client,
  category,
  date
}`;

// Query templates for different filter/sort combinations
const projectsQueryLatest = groq`*[_type == "project"] | order(date desc, title asc){
  _id,
  title,
  slug,
  shortDescription,
  coverImage,
  client,
  category,
  date
}`;

const projectsQueryOldest = groq`*[_type == "project"] | order(date asc, title asc){
  _id,
  title,
  slug,
  shortDescription,
  coverImage,
  client,
  category,
  date
}`;

const projectsQueryTitle = groq`*[_type == "project"] | order(title asc){
  _id,
  title,
  slug,
  shortDescription,
  coverImage,
  client,
  category,
  date
}`;

const projectsQueryCategoryLatest = groq`*[_type == "project" && category == $category] | order(date desc, title asc){
  _id,
  title,
  slug,
  shortDescription,
  coverImage,
  client,
  category,
  date
}`;

const projectsQueryCategoryOldest = groq`*[_type == "project" && category == $category] | order(date asc, title asc){
  _id,
  title,
  slug,
  shortDescription,
  coverImage,
  client,
  category,
  date
}`;

const projectsQueryCategoryTitle = groq`*[_type == "project" && category == $category] | order(title asc){
  _id,
  title,
  slug,
  shortDescription,
  coverImage,
  client,
  category,
  date
}`;

// Query with filtering and sorting support
export function projectsQuery(
  category?: string,
  sortBy: "latest" | "oldest" | "title" = "latest"
) {
  const hasCategoryFilter = category && category !== "all";

  if (hasCategoryFilter) {
    switch (sortBy) {
      case "oldest":
        return projectsQueryCategoryOldest;
      case "title":
        return projectsQueryCategoryTitle;
      default:
        return projectsQueryCategoryLatest;
    }
  } else {
    switch (sortBy) {
      case "oldest":
        return projectsQueryOldest;
      case "title":
        return projectsQueryTitle;
      default:
        return projectsQueryLatest;
    }
  }
}

// Get all unique categories for filter dropdown
export const categoriesQuery = groq`array::unique(*[_type == "project" && defined(category)].category)`;

