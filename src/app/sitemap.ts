import type { MetadataRoute } from "next";
import { academicProfileConfig } from "@/data/academic-profile";
import { allProjects } from "@/data/projects";
import { SITE_URL } from "@/lib/site-url";

const ACADEMIC_ROUTES = [
  { path: "/recruiter", priority: 0.9 },
  { path: "/recruiter/match", priority: 0.85 },
  { path: "/playground", priority: 0.9 },
  { path: "/lab", priority: 0.85 },
  { path: "/explore", priority: 0.85 },
  { path: "/profile", priority: 0.9 },
  { path: "/profile/about", priority: 0.8 },
  { path: "/profile/research", priority: 0.85 },
  { path: "/profile/projects", priority: 0.85 },
  { path: "/profile/blogs", priority: 0.7 },
  { path: "/profile/gallery", priority: 0.7 },
  { path: "/profile/contact", priority: 0.75 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const projectEntries: MetadataRoute.Sitemap = allProjects.map((project) => ({
    url: `${SITE_URL}/projects/${project.id}`,
    changeFrequency: "monthly",
    priority: project.isFlagship ? 0.9 : 0.8,
  }));

  const academicEntries: MetadataRoute.Sitemap = ACADEMIC_ROUTES.map(
    (route) => ({
      url: `${SITE_URL}${route.path}`,
      changeFrequency: "monthly",
      priority: route.priority,
    })
  );

  const blogEntries: MetadataRoute.Sitemap = academicProfileConfig.blogPosts
    .filter((post) => post.published)
    .map((post) => ({
      url: `${SITE_URL}/profile/blogs/${post.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  return [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...academicEntries,
    ...blogEntries,
    ...projectEntries,
  ];
}
