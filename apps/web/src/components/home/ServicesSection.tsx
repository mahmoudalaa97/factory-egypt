'use client';

import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';

interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon?: string;
  thumbnail?: string;
}

interface ServicesSectionProps {
  services: Service[];
}

export default function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive industrial solutions tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.slice(0, 6).map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.slug}`}
              className="card group hover:scale-105 transition-transform duration-300"
            >
              <div className="p-6">
                {service.icon && (
                  <div className="w-14 h-14 bg-primary-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-200 transition-colors">
                    <span className="text-2xl">{service.icon}</span>
                  </div>
                )}
                
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 line-clamp-3">
                  {service.description}
                </p>

                <div className="mt-4 inline-flex items-center text-primary-600 font-medium group-hover:translate-x-1 transition-transform">
                  Learn more <FaArrowRight className="ml-2" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link href="/services" className="btn-primary">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
