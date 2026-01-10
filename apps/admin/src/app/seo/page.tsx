"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Breadcrumbs from "../../components/layout/Breadcrumbs";
import { adminApi } from "../../lib/api";
import { toast } from "sonner";
import { FaSave, FaSpinner } from "react-icons/fa";

export default function SEOPage() {
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [page, setPage] = useState("home");
  const [seoData, setSeoData] = useState({
    title: "",
    description: "",
    keywords: "",
    ogImage: "",
  });

  useEffect(() => {
    loadSeoSettings();
  }, [page]);

  const loadSeoSettings = async () => {
    setLoadingData(true);
    try {
      const response = await adminApi.getSeoSettings(page);
      if (response.data) {
        setSeoData({
          title: response.data.title || "",
          description: response.data.description || "",
          keywords: Array.isArray(response.data.keywords)
            ? response.data.keywords.join(", ")
            : response.data.keywords || "",
          ogImage: response.data.ogImage || "",
        });
      }
    } catch (error) {
      console.error("Failed to load SEO settings:", error);
      // Reset form if no settings found
      setSeoData({
        title: "",
        description: "",
        keywords: "",
        ogImage: "",
      });
    } finally {
      setLoadingData(false);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const payload = {
        ...seoData,
        keywords: seoData.keywords
          .split(",")
          .map((k) => k.trim())
          .filter(Boolean),
      };
      await adminApi.updateSeoSettings(page, payload);
      toast.success("SEO settings updated successfully");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update SEO settings");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl">
        <Breadcrumbs />

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">SEO Settings</h1>
          <p className="text-gray-600 mt-1">
            Manage meta tags and SEO settings for each page
          </p>
        </div>

        <div className="card p-6 space-y-6">
          <div>
            <label className="label">Select Page</label>
            <select
              value={page}
              onChange={(e) => setPage(e.target.value)}
              className="input"
              disabled={loadingData}
            >
              <option value="home">Home</option>
              <option value="about">About</option>
              <option value="services">Services</option>
              <option value="projects">Projects</option>
              <option value="contact">Contact</option>
            </select>
          </div>

          {loadingData ? (
            <div className="flex justify-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-600"></div>
            </div>
          ) : (
            <>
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
                  maxLength={60}
                />
                <div className="flex justify-between items-center mt-1">
                  <p className="text-xs text-gray-500">
                    Recommended: 50-60 characters
                  </p>
                  <p
                    className={`text-xs ${seoData.title.length > 60 ? "text-red-600" : "text-gray-500"}`}
                  >
                    {seoData.title.length}/60
                  </p>
                </div>
              </div>

              <div>
                <label className="label">Meta Description</label>
                <textarea
                  value={seoData.description}
                  onChange={(e) =>
                    setSeoData((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  rows={3}
                  className="input"
                  placeholder="Factory Egypt provides comprehensive industrial solutions..."
                  maxLength={160}
                />
                <div className="flex justify-between items-center mt-1">
                  <p className="text-xs text-gray-500">
                    Recommended: 150-160 characters
                  </p>
                  <p
                    className={`text-xs ${seoData.description.length > 160 ? "text-red-600" : "text-gray-500"}`}
                  >
                    {seoData.description.length}/160
                  </p>
                </div>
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
                <p className="text-xs text-gray-500 mt-1">
                  Separate keywords with commas
                </p>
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
                <p className="text-xs text-gray-500 mt-1">
                  Image displayed when shared on social media (1200x630px recommended)
                </p>
              </div>

              <button
                onClick={handleSave}
                disabled={loading}
                className="btn-primary flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <FaSave />
                    Save SEO Settings
                  </>
                )}
              </button>
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
