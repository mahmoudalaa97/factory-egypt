import Link from 'next/link';
import { FaEnvelope, FaPhone } from 'react-icons/fa';

export default function CTASection() {
  return (
    <section className="section-padding bg-gradient-to-r from-primary-600 to-primary-700 text-white">
      <div className="container-custom text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Ready to Start Your Project?
        </h2>
        <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
          Contact us today to discuss your industrial solutions needs and discover how we can help bring your vision to life.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-white text-primary-600 font-semibold rounded-lg hover:bg-primary-50 transition-colors shadow-lg"
          >
            <FaEnvelope className="mr-2" />
            Get in Touch
          </Link>
          
          <a
            href="tel:+201234567890"
            className="inline-flex items-center px-8 py-4 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-400 transition-colors border-2 border-white"
          >
            <FaPhone className="mr-2" />
            Call Us Now
          </a>
        </div>
      </div>
    </section>
  );
}
