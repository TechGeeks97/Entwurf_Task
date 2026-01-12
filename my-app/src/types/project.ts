import { PortableTextBlock } from "@portabletext/react";
import { SanityImageSource } from "@sanity/image-url/lib/types/types";

export interface Project {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  shortDescription: string;
  coverImage: SanityImageSource;
  client?: string;
  date?: string;
  category?: string;
  secondaryTitle?: string;
  secondaryBody?: PortableTextBlock[];
  tellUsMore?: PortableTextBlock[];
}

export interface ProjectPreview {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  shortDescription: string;
  coverImage: SanityImageSource;
  client?: string;
  date?: string;
  category?: string;
}

