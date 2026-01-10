"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaHome,
  FaCog,
  FaImages,
  FaEnvelope,
  FaUsers,
  FaBriefcase,
  FaFileAlt,
  FaChartLine,
  FaUserCircle,
  FaTimes,
} from "react-icons/fa";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: FaHome },
  { name: "Services", href: "/services", icon: FaBriefcase },
  { name: "Projects", href: "/projects", icon: FaFileAlt },
  {
    name: "Content",
    href: "/content",
    icon: FaFileAlt,
    subItems: [
      { name: "Home Page", href: "/content/home" },
      { name: "About Page", href: "/content/about" },
      { name: "Contact Page", href: "/content/contact" },
    ],
  },
  { name: "Inquiries", href: "/inquiries", icon: FaEnvelope },
  { name: "Media Library", href: "/media", icon: FaImages },
  { name: "Client Logos", href: "/clients", icon: FaUserCircle },
  { name: "Milestones", href: "/milestones", icon: FaFileAlt },
  { name: "SEO Settings", href: "/seo", icon: FaChartLine },
  { name: "Users", href: "/users", icon: FaUsers },
  { name: "Settings", href: "/settings", icon: FaCog },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-sidebar text-white transform transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:z-auto
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between h-16 px-6 border-b border-sidebar-light">
            <Link href="/dashboard" className="flex items-center space-x-2">
              <span className="text-xl font-bold">Factory Egypt</span>
            </Link>
            <button
              onClick={onClose}
              className="lg:hidden text-white hover:text-gray-300"
            >
              <FaTimes />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 overflow-y-auto scrollbar-thin">
            <ul className="space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);

                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`
                        flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors
                        ${
                          active
                            ? "bg-primary-600 text-white"
                            : "text-gray-300 hover:bg-sidebar-hover hover:text-white"
                        }
                      `}
                      onClick={() => {
                        if (window.innerWidth < 1024) {
                          onClose();
                        }
                      }}
                    >
                      <Icon className="mr-3 text-lg" />
                      {item.name}
                    </Link>

                    {/* Sub-items */}
                    {item.subItems && active && (
                      <ul className="ml-4 mt-2 space-y-1">
                        {item.subItems.map((subItem) => (
                          <li key={subItem.name}>
                            <Link
                              href={subItem.href}
                              className={`
                                flex items-center px-4 py-2 text-sm rounded-lg transition-colors
                                ${
                                  pathname === subItem.href
                                    ? "bg-primary-700 text-white"
                                    : "text-gray-400 hover:bg-sidebar-hover hover:text-white"
                                }
                              `}
                              onClick={() => {
                                if (window.innerWidth < 1024) {
                                  onClose();
                                }
                              }}
                            >
                              {subItem.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-sidebar-light">
            <p className="text-xs text-gray-400">© 2026 Factory Egypt</p>
          </div>
        </div>
      </aside>
    </>
  );
}
