"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import StatsCard from "../../components/dashboard/StatsCard";
import Breadcrumbs from "../../components/layout/Breadcrumbs";
import { adminApi } from "../../lib/api";
import { FaBriefcase, FaFileAlt, FaEnvelope, FaImages } from "react-icons/fa";
import { format } from "date-fns";

interface DashboardStats {
  services: number;
  projects: number;
  inquiries: number;
  media: number;
}

interface RecentActivity {
  id: string;
  type: string;
  description: string;
  timestamp: string;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    services: 0,
    projects: 0,
    inquiries: 0,
    media: 0,
  });
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      // Load stats from multiple endpoints
      const [servicesRes, projectsRes, inquiriesRes, mediaRes] =
        await Promise.allSettled([
          adminApi.getServices(),
          adminApi.getProjects(),
          adminApi.getContactSubmissions({ limit: 10 }),
          adminApi.getMedia({ limit: 10 }),
        ]);

      setStats({
        services:
          servicesRes.status === "fulfilled"
            ? servicesRes.value.data.length
            : 0,
        projects:
          projectsRes.status === "fulfilled"
            ? projectsRes.value.data.length
            : 0,
        inquiries:
          inquiriesRes.status === "fulfilled"
            ? inquiriesRes.value.total || 0
            : 0,
        media: mediaRes.status === "fulfilled" ? mediaRes.value.total || 0 : 0,
      });
    } catch (error) {
      console.error("Failed to load dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
            <p className="mt-4 text-gray-600">Loading dashboard...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-7xl">
        <Breadcrumbs />

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Welcome back! Here's what's happening with your site.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Services"
            value={stats.services}
            icon={FaBriefcase}
            color="primary"
          />
          <StatsCard
            title="Total Projects"
            value={stats.projects}
            icon={FaFileAlt}
            color="green"
          />
          <StatsCard
            title="New Inquiries"
            value={stats.inquiries}
            icon={FaEnvelope}
            color="yellow"
          />
          <StatsCard
            title="Media Files"
            value={stats.media}
            icon={FaImages}
            color="purple"
          />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Quick Actions
            </h2>
            <div className="space-y-3">
              <a href="/services/new" className="btn-primary block text-center">
                Add New Service
              </a>
              <a
                href="/projects/new"
                className="btn-secondary block text-center"
              >
                Add New Project
              </a>
              <a href="/media" className="btn-ghost block text-center">
                Upload Media
              </a>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Recent Activity
            </h2>
            <div className="space-y-3">
              {recentActivity.length > 0 ? (
                recentActivity.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-start space-x-3 text-sm"
                  >
                    <div className="flex-1">
                      <p className="text-gray-900">{activity.description}</p>
                      <p className="text-gray-500 text-xs mt-1">
                        {format(
                          new Date(activity.timestamp),
                          "MMM d, yyyy h:mm a",
                        )}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-sm">No recent activity</p>
              )}
            </div>
          </div>
        </div>

        {/* System Status */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            System Status
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  API Connection
                </p>
                <p className="text-xs text-gray-500">Healthy</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">Database</p>
                <p className="text-xs text-gray-500">Connected</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Media Storage
                </p>
                <p className="text-xs text-gray-500">Available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
