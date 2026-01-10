import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FaChevronLeft, FaCalendar, FaMapMarkerAlt } from "react-icons/fa";
import { publicApi } from "../../../lib/api";

interface ProjectDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  try {
    const project = await publicApi.getProjectBySlug(params.slug);
    return {
      title: project.data.title,
      description: project.data.description,
    };
  } catch (error) {
    return {
      title: "Project Not Found",
    };
  }
}

export async function generateStaticParams() {
  try {
    const response = await publicApi.getProjects({ limit: 100 });
    const projects = response.data || [];
    return projects.map((project: any) => ({
      slug: project.slug,
    }));
  } catch (error) {
    return [];
  }
}

async function getProject(slug: string) {
  try {
    const response = await publicApi.getProjectBySlug(slug);
    return response.data;
  } catch (error) {
    return null;
  }
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const project = await getProject(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <div>
      {/* Breadcrumb */}
      <section className="bg-gray-50 py-6">
        <div className="container-custom">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-600 hover:text-primary-600">
              Home
            </Link>
            <span className="text-gray-400">/</span>
            <Link
              href="/projects"
              className="text-gray-600 hover:text-primary-600"
            >
              Projects
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">{project.title}</span>
          </nav>
        </div>
      </section>

      {/* Project Header */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <Link
            href="/projects"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6"
          >
            <FaChevronLeft className="mr-2" />
            Back to Projects
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div>
              {project.thumbnail && (
                <div className="relative h-96 rounded-lg overflow-hidden shadow-lg mb-4">
                  <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              {project.images && project.images.length > 0 && (
                <div className="grid grid-cols-2 gap-4">
                  {project.images
                    .slice(0, 4)
                    .map((image: string, index: number) => (
                      <div
                        key={index}
                        className="relative h-40 rounded-lg overflow-hidden"
                      >
                        <Image
                          src={image}
                          alt={`${project.title} ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                </div>
              )}
            </div>

            {/* Content */}
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {project.title}
              </h1>

              <div className="flex flex-wrap gap-4 mb-6">
                {project.completionYear && (
                  <div className="flex items-center text-gray-600">
                    <FaCalendar className="mr-2 text-primary-600" />
                    <span>{project.completionYear}</span>
                  </div>
                )}
                {project.location && (
                  <div className="flex items-center text-gray-600">
                    <FaMapMarkerAlt className="mr-2 text-primary-600" />
                    <span>{project.location}</span>
                  </div>
                )}
              </div>

              <p className="text-lg text-gray-600 mb-8">
                {project.description}
              </p>

              {project.client && (
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">
                    Client
                  </h3>
                  <p className="text-lg text-gray-900">{project.client}</p>
                </div>
              )}

              {project.scope && (
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">
                    Project Scope
                  </h3>
                  <p className="text-gray-700">{project.scope}</p>
                </div>
              )}

              {project.services && project.services.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                    Related Services
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.services.map((service: any) => (
                      <Link
                        key={service.id}
                        href={`/services/${service.slug}`}
                        className="px-4 py-2 bg-primary-100 text-primary-700 rounded-md hover:bg-primary-200 transition-colors"
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary-600 text-white text-center">
        <div className="container-custom">
          <h2 className="text-3xl font-bold mb-4">
            Have a Similar Project in Mind?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can bring your vision to life
          </p>
          <Link
            href="/contact"
            className="btn-primary bg-white text-primary-600 hover:bg-primary-50"
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  );
}
