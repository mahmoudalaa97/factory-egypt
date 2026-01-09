import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';

interface ServiceCardProps {
  service: {
    id: string;
    title: string;
    slug: string;
    description: string;
    icon?: string;
    thumbnail?: string;
  };
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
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
        
        <p className="text-gray-600 line-clamp-3 mb-4">
          {service.description}
        </p>

        <div className="inline-flex items-center text-primary-600 font-medium group-hover:translate-x-1 transition-transform">
          Learn more <FaArrowRight className="ml-2" />
        </div>
      </div>
    </Link>
  );
}
