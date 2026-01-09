import { Metadata } from 'next';
import ServiceCard from '../../components/services/ServiceCard';
import { publicApi } from '../../lib/api';

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Explore our comprehensive range of industrial solutions and engineering services',
};

async function getServices() {
  try {
    const response = await publicApi.getServices();
    return response.data || [];
  } catch (error) {
    console.error('Error fetching services:', error);
    return [];
  }
}

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Our Services
          </h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Comprehensive industrial solutions tailored to meet your specific needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-custom">
          {services.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service: any) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                No services available at the moment.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
