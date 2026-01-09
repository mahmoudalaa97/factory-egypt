'use client';

interface Milestone {
  id: string;
  year: number;
  title: string;
  description: string;
  order: number;
}

interface MilestonesSectionProps {
  milestones: Milestone[];
}

export default function MilestonesSection({ milestones }: MilestonesSectionProps) {
  const sortedMilestones = [...milestones].sort((a, b) => b.year - a.year);

  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title">Our Journey</h2>
          <p className="section-subtitle">
            Key milestones in our growth and development
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary-200 hidden md:block"></div>

            <div className="space-y-8">
              {sortedMilestones.map((milestone, index) => (
                <div key={milestone.id} className="relative flex items-start">
                  {/* Timeline dot */}
                  <div className="hidden md:flex absolute left-6 w-5 h-5 bg-primary-600 rounded-full border-4 border-white shadow-md"></div>

                  <div className="md:ml-16 flex-1">
                    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                      <div className="flex items-center mb-2">
                        <span className="text-3xl font-bold text-primary-600 mr-4">
                          {milestone.year}
                        </span>
                        <h3 className="text-xl font-semibold text-gray-900">
                          {milestone.title}
                        </h3>
                      </div>
                      <p className="text-gray-600">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
