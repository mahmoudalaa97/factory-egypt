import { Metadata } from 'next';
import HeroSection from '../components/home/HeroSection';
import ServicesSection from '../components/home/ServicesSection';
import ProjectsSection from '../components/home/ProjectsSection';
import ClientsSection from '../components/home/ClientsSection';
import MilestonesSection from '../components/home/MilestonesSection';
import CTASection from '../components/home/CTASection';
import { publicApi } from '../lib/api';

export const metadata: Metadata = {
  title: 'Home',
  description: 'Factory Egypt - Leading provider of industrial solutions and engineering services in Egypt',
};

async function getHomeData() {
  try {
    const [services, projects, clients, milestones] = await Promise.all([
      publicApi.getServices(),
      publicApi.getProjects({ limit: 4 }),
      publicApi.getClients(),
      publicApi.getMilestones(),
    ]);

    return {
      services: services.data || [],
      projects: projects.data || [],
      clients: clients.data || [],
      milestones: milestones.data || [],
    };
  } catch (error) {
    console.error('Error fetching home data:', error);
    return {
      services: [],
      projects: [],
      clients: [],
      milestones: [],
    };
  }
}

export default async function HomePage() {
  const { services, projects, clients, milestones } = await getHomeData();

  return (
    <div>
      <HeroSection />
      
      {services.length > 0 && <ServicesSection services={services} />}
      
      {projects.length > 0 && <ProjectsSection projects={projects} />}
      
      {clients.length > 0 && <ClientsSection clients={clients} />}
      
      {milestones.length > 0 && <MilestonesSection milestones={milestones} />}
      
      <CTASection />
    </div>
  );
}
