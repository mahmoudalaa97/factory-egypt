import { MetadataRoute } from 'next';
import { publicApi } from '../lib/api';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_WEB_URL || 'http://localhost:3000';

  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    },
  ];

  try {
    // Fetch dynamic pages
    const [services, projects] = await Promise.all([
      publicApi.getServices().catch(() => ({ data: [] })),
      publicApi.getProjects({ limit: 100 }).catch(() => ({ data: [] })),
    ]);

    const servicePages = (services.data || []).map((service: any) => ({
      url: `${baseUrl}/services/${service.slug}`,
      lastModified: new Date(service.updatedAt || Date.now()),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));

    const projectPages = (projects.data || []).map((project: any) => ({
      url: `${baseUrl}/projects/${project.slug}`,
      lastModified: new Date(project.updatedAt || Date.now()),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }));

    return [...staticPages, ...servicePages, ...projectPages];
  } catch (error) {
    console.error('Error generating sitemap:', error);
    return staticPages;
  }
}
