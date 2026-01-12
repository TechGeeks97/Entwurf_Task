
# TRX Portfolio – Creative Brand Marketing Site

A portfolio website built with **Next.js**, **TypeScript**, **Styled Components**, and **Sanity CMS**.

This project shows a **real-world setup** for a creative brand site, with filtering, sorting, and a scalable component system.

---

## Overview

The site has:

* A **Projects Listing page** with filtering, sorting, and pagination
* **Project Detail pages** that show project info from Sanity CMS
* Reusable UI components and a **theme system**

### Images

> I didn’t have access to the Figma assets, so I used **placeholder images**.
> The layout and image setup are ready to swap in real assets later.

---

## Pages

### 1. Projects Listing (`/projects`)

* Grid of project cards
* Each card shows title, description, cover image, and link to detail page
* Server-rendered data for SEO and fast loading
* Responsive design (works on mobile and desktop)

### 2. Home Page (`/`) 

* Filter projects by category
* Sort by latest, oldest, or A–Z
* Pagination (6 items per page)
* URL-based state so you can share filtered views

### 3. Project Detail (`/projects/[slug]`)

* Pre-rendered pages using static generation
* Shows title, hero image, client, date, category
* Rich text content and “Tell Us More” section
* Related projects carousel
* SEO-friendly metadata

---

## Rendering Choices

* **Home page (SSR)** – Needed dynamic filtering and sorting
* **Project pages (SSG)** – Pre-rendered for fast load and SEO
* **Interactive components (CSR)** – Dropdowns, pagination, and UI state run client-side for smooth interactions



## Sanity CMS

* I set up the schema locally with Sanity Studio, then deployed it
* Added project content via the Sanity dashboard (title, description, images, metadata)
* Chose Sanity because it’s easy to update content without touching code, works well with Next.js, and handles images through a CDN



## Components & Architecture

* **Reusable UI Components**: `Button`, `Dropdown`, `Pagination`, `Input`, `Icon`, `EmptyState`, `Container` (layout primitive)
* **Layout Components**: `Layout`, `Navbar`, `Footer`
* **Feature Components**: `Card`, `RelatedProjects`, `HomePageContent`
* Organized by feature: `features/projects`, `components/ui`, `hooks`, `lib`, `utils`
* Typed with TypeScript for safety
* Styled with **Styled Components**
* Theme system with separated types (`types/Theme.ts`) and implementation (`styles/Theme.ts`)

> Dark/light mode toggle is implemented but currently **commented out** due to a bug. The theme setup is ready to use when fixed.



## Scaling & Future Improvements

* Could be split into a monorepo with shared UI, hooks, and features for multiple apps
* Improvements I’d make with more time:

  * Fix dark/light toggle
  * Add skeleton loaders and error boundaries
  * TypeScript types generated from Sanity schema
  * Tests (unit, integration)



## Tech Stack

* **Next.js (App Router)**
* **React**
* **TypeScript**
* **Styled Components**
* **Sanity CMS**
* **ES6+ / Git**


