"use client";

import { useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Breadcrumbs from "../../components/layout/Breadcrumbs";
import { adminApi } from "../../lib/api";
import { toast } from "sonner";

export default function SEOPage() {
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState("home");
  const [seoData, setSeoData] = useState({
    title: "",
    description: "",
    keywords: "",
    ogImage: "",
  });

  const handleSave = async () => {
    setLoading(true);
    try {
      await adminApi.updateSeoSettings(page, seoData);
      toast.success("SEO settings updated");
    } catch (error) {
      toast.error("Failed to update");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl">
        <Breadcrumbs />
        <h1 className="text-3xl font-bold mb-6">SEO Settings</h1>

        <div className="card p-6 space-y-6">
          <div>
            <label className="label">Select Page</label>
            <select
              value={page}
              onChange={(e) => setPage(e.target.value)}
              className="input"
            >
              <option value="home">Home</option>
              <option value="about">About</option>
              <option value="services">Services</option>
              <option value="projects">Projects</option>
              <option value="contact">Contact</option>
            </select>
          </div>

          <div>
            <label className="label">Meta Title</label>
            <input
              type="text"
              value={seoData.title}
              onChange={(e) =>
                setSeoData((prev) => ({ ...prev, title: e.target.value }))
              }
              className="input"
              placeholder="Factory Egypt - Industrial Solutions"
            />
            <p className="text-xs text-gray-500 mt-1">Max 60 characters</p>
          </div>

          <div>
            <label className="label">Meta Description</label>
            <textarea
              value={seoData.description}
              onChange={(e) =>
                setSeoData((prev) => ({ ...prev, description: e.target.value }))
              }
              rows={3}
              className="input"
              placeholder="Factory Egypt provides comprehensive industrial solutions..."
            />
            <p className="text-xs text-gray-500 mt-1">Max 160 characters</p>
          </div>

          <div>
            <label className="label">Keywords (comma-separated)</label>
            <input
              type="text"
              value={seoData.keywords}
              onChange={(e) =>
                setSeoData((prev) => ({ ...prev, keywords: e.target.value }))
              }
              className="input"
              placeholder="industrial, manufacturing, egypt"
            />
          </div>

          <div>
            <label className="label">Open Graph Image URL</label>
            <input
              type="text"
              value={seoData.ogImage}
              onChange={(e) =>
                setSeoData((prev) => ({ ...prev, ogImage: e.target.value }))
              }
              className="input"
              placeholder="/uploads/og-image.jpg"
            />
          </div>

          <button
            onClick={handleSave}
            disabled={loading}
            className="btn-primary"
          >
            {loading ? "Saving..." : "Save SEO Settings"}
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
