import Link from 'next/link';
import Image from 'next/image';
import { FaArrowRight } from 'react-icons/fa';

interface ProjectCardProps {
  project: {
    id: string;
    title: string;
    slug: string;
    description: string;
    thumbnail?: string;
    completionYear?: number;
  };
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="card group"
    >
      {project.thumbnail && (
        <div className="relative h-64 overflow-hidden">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
      )}
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
            {project.title}
          </h3>
          {project.completionYear && (
            <span className="text-sm text-gray-500">
              {project.completionYear}
            </span>
          )}
        </div>
        
        <p className="text-gray-600 line-clamp-2 mb-4">
          {project.description}
        </p>

        <div className="inline-flex items-center text-primary-600 font-medium group-hover:translate-x-1 transition-transform">
          View project <FaArrowRight className="ml-2" />
        </div>
      </div>
    </Link>
  );
}
