import { Metadata } from "next";
import MilestonesSection from "../../components/home/MilestonesSection";
import { publicApi } from "../../lib/api";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Factory Egypt - our history, vision, mission, and commitment to industrial excellence",
};

async function getAboutData() {
  try {
    const [pageContent, milestones] = await Promise.all([
      publicApi.getPageContent("about"),
      publicApi.getMilestones(),
    ]);

    return {
      content: pageContent.data || {},
      milestones: milestones.data || [],
    };
  } catch (error) {
    console.error("Error fetching about data:", error);
    return {
      content: {},
      milestones: [],
    };
  }
}

export default async function AboutPage() {
  const { content, milestones } = await getAboutData();

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            About Factory Egypt
          </h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Your trusted partner in industrial solutions since 2016
          </p>
        </div>
      </section>

      {/* Company History */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-title text-center mb-8">Our Story</h2>
            <div className="prose prose-lg max-w-none text-gray-700">
              <p>
                Factory Egypt was established in 2016 with a vision to
                revolutionize the industrial sector in Egypt. From our humble
                beginnings, we have grown into a leading provider of
                comprehensive industrial solutions and engineering services.
              </p>
              <p>
                Our commitment to excellence, innovation, and customer
                satisfaction has enabled us to serve numerous clients across
                various industries, delivering projects that exceed expectations
                and drive business growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Vision */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                <svg
                  className="w-8 h-8 text-primary-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Our Vision
              </h3>
              <p className="text-gray-600 leading-relaxed">
                To be the leading provider of innovative industrial solutions in
                Egypt and the region, recognized for our technical excellence,
                reliability, and commitment to sustainable growth.
              </p>
            </div>

            {/* Mission */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                <svg
                  className="w-8 h-8 text-primary-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Our Mission
              </h3>
              <p className="text-gray-600 leading-relaxed">
                To deliver exceptional industrial solutions that empower our
                clients to achieve their business objectives through innovation,
                quality, and dedicated partnership.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      {milestones.length > 0 && <MilestonesSection milestones={milestones} />}

      {/* Core Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="section-title text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Excellence
              </h3>
              <p className="text-gray-600">
                We strive for excellence in everything we do, maintaining the
                highest standards of quality and professionalism.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🤝</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Integrity
              </h3>
              <p className="text-gray-600">
                Honesty, transparency, and ethical conduct are the foundation of
                our business relationships.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💡</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Innovation
              </h3>
              <p className="text-gray-600">
                We embrace innovation and continuously seek new ways to improve
                our solutions and services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary-600 text-white text-center">
        <div className="container-custom">
          <h2 className="text-3xl font-bold mb-4">Ready to Work Together?</h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help your business succeed
          </p>
          <a
            href="/contact"
            className="btn-primary bg-white text-primary-600 hover:bg-primary-50"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  );
}
