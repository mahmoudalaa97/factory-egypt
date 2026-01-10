import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FaChevronLeft, FaCheck } from "react-icons/fa";
import { publicApi } from "../../../lib/api";

interface ServiceDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  try {
    const service = await publicApi.getServiceBySlug(params.slug);
    return {
      title: service.data.title,
      description: service.data.description,
    };
  } catch (error) {
    return {
      title: "Service Not Found",
    };
  }
}

export async function generateStaticParams() {
  try {
    const response = await publicApi.getServices();
    const services = response.data || [];
    return services.map((service: any) => ({
      slug: service.slug,
    }));
  } catch (error) {
    return [];
  }
}

async function getService(slug: string) {
  try {
    const response = await publicApi.getServiceBySlug(slug);
    return response.data;
  } catch (error) {
    return null;
  }
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const service = await getService(params.slug);

  if (!service) {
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
              href="/services"
              className="text-gray-600 hover:text-primary-600"
            >
              Services
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">{service.title}</span>
          </nav>
        </div>
      </section>

      {/* Service Header */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <Link
            href="/services"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6"
          >
            <FaChevronLeft className="mr-2" />
            Back to Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Content */}
            <div>
              {service.icon && (
                <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-3xl">{service.icon}</span>
                </div>
              )}

              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {service.title}
              </h1>

              <p className="text-lg text-gray-600 mb-8">
                {service.description}
              </p>

              {service.features && service.features.length > 0 && (
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    Key Features
                  </h2>
                  <ul className="space-y-3">
                    {service.features.map((feature: string, index: number) => (
                      <li key={index} className="flex items-start">
                        <FaCheck className="text-primary-600 mt-1 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Image Gallery */}
            <div>
              {service.thumbnail && (
                <div className="relative h-96 rounded-lg overflow-hidden shadow-lg mb-4">
                  <Image
                    src={service.thumbnail}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              {service.images && service.images.length > 0 && (
                <div className="grid grid-cols-2 gap-4">
                  {service.images
                    .slice(0, 4)
                    .map((image: string, index: number) => (
                      <div
                        key={index}
                        className="relative h-40 rounded-lg overflow-hidden"
                      >
                        <Image
                          src={image}
                          alt={`${service.title} ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {service.projects && service.projects.length > 0 && (
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Related Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {service.projects.map((project: any) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="card group"
                >
                  {project.thumbnail && (
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={project.thumbnail}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-padding bg-primary-600 text-white text-center">
        <div className="container-custom">
          <h2 className="text-3xl font-bold mb-4">
            Interested in This Service?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Contact us to discuss your requirements and how we can help
          </p>
          <Link
            href="/contact"
            className="btn-primary bg-white text-primary-600 hover:bg-primary-50"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
