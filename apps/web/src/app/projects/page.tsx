import { Metadata } from 'next';
import { Suspense } from 'react';
import ProjectCard from '../../components/projects/ProjectCard';
import ProjectsFilter from '../../components/projects/ProjectsFilter';
import Pagination from '../../components/projects/Pagination';
import { publicApi } from '../../lib/api';

export const metadata: Metadata = {
  title: 'Our Projects',
  description: 'Explore our portfolio of successful industrial projects across Egypt',
};

interface ProjectsPageProps {
  searchParams: {
    page?: string;
    service?: string;
    year?: string;
  };
}

async function getProjects(params: { page?: number; service?: string; year?: number }) {
  try {
    const response = await publicApi.getProjects({
      page: params.page || 1,
      limit: 12,
      service: params.service,
      year: params.year,
    });
    return {
      projects: response.data || [],
      pagination: response.pagination || { page: 1, totalPages: 1, total: 0 },
    };
  } catch (error) {
    console.error('Error fetching projects:', error);
    return {
      projects: [],
      pagination: { page: 1, totalPages: 1, total: 0 },
    };
  }
}

async function getServices() {
  try {
    const response = await publicApi.getServices();
    return response.data || [];
  } catch (error) {
    return [];
  }
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const page = parseInt(searchParams.page || '1');
  const service = searchParams.service;
  const year = searchParams.year ? parseInt(searchParams.year) : undefined;

  const [{ projects, pagination }, services] = await Promise.all([
    getProjects({ page, service, year }),
    getServices(),
  ]);

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Our Projects
          </h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Discover our portfolio of successful industrial solutions
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section className="section-padding">
        <div className="container-custom">
          {/* Filter */}
          <Suspense fallback={<div>Loading filters...</div>}>
            <ProjectsFilter services={services} />
          </Suspense>

          {/* Projects Grid */}
          {projects.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project: any) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>

              {/* Pagination */}
              <Suspense fallback={<div>Loading pagination...</div>}>
                <Pagination
                  currentPage={pagination.page}
                  totalPages={pagination.totalPages}
                />
              </Suspense>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                No projects found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
