'use client';

import { useRouter, useSearchParams } from 'next/navigation';

interface ProjectsFilterProps {
  services: Array<{ id: string; title: string; slug: string }>;
}

export default function ProjectsFilter({ services }: ProjectsFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentService = searchParams.get('service') || 'all';

  const handleServiceChange = (serviceSlug: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (serviceSlug === 'all') {
      params.delete('service');
    } else {
      params.set('service', serviceSlug);
    }
    params.delete('page'); // Reset to first page on filter change
    router.push(`/projects?${params.toString()}`);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-8">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => handleServiceChange('all')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            currentService === 'all'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          All Projects
        </button>
        
        {services.map((service) => (
          <button
            key={service.id}
            onClick={() => handleServiceChange(service.slug)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              currentService === service.slug
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {service.title}
          </button>
        ))}
      </div>
    </div>
  );
}
