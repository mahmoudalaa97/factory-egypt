import Link from "next/link";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaLinkedin,
  FaFacebook,
  FaTwitter,
} from "react-icons/fa";

const navigation = {
  services: [{ name: "All Services", href: "/services" }],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ],
  social: [
    { name: "LinkedIn", href: "#", icon: FaLinkedin },
    { name: "Facebook", href: "#", icon: FaFacebook },
    { name: "Twitter", href: "#", icon: FaTwitter },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">FE</span>
              </div>
              <span className="text-xl font-bold text-white">
                Factory Egypt
              </span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Leading provider of industrial solutions and engineering services
              in Egypt. Delivering excellence and innovation since 2016.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href="tel:+201234567890"
                className="flex items-center space-x-3 hover:text-primary-400 transition-colors"
              >
                <FaPhone className="h-5 w-5 text-primary-500" />
                <span>+20 123 456 7890</span>
              </a>
              <a
                href="mailto:info@factory-egypt.com"
                className="flex items-center space-x-3 hover:text-primary-400 transition-colors"
              >
                <FaEnvelope className="h-5 w-5 text-primary-500" />
                <span>info@factory-egypt.com</span>
              </a>
              <div className="flex items-start space-x-3">
                <FaMapMarkerAlt className="h-5 w-5 text-primary-500 mt-1 flex-shrink-0" />
                <span>Cairo, Egypt</span>
              </div>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-primary-400 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-primary-400 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-sm text-gray-400">
              © {currentYear} Factory Egypt. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {navigation.social.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                  >
                    <Icon className="h-6 w-6" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
