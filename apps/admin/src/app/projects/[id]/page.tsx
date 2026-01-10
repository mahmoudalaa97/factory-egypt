"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import Breadcrumbs from "../../../components/layout/Breadcrumbs";
import { adminApi } from "../../../lib/api";
import { toast } from "sonner";
import { FaSave, FaSpinner } from "react-icons/fa";

export default function EditProjectPage() {
  const params = useParams();
  const router = useRouter();
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    description: "",
    thumbnail: "",
    status: "DRAFT",
    featured: false,
    images: "",
    year: "",
    client: "",
    location: "",
  });

  useEffect(() => {
    loadProject();
  }, [params.id]);

  const loadProject = async () => {
    try {
      const response = await adminApi.getProject(params.id as string);
      const projectData = response.data;
      setProject(projectData);
      setFormData({
        title: projectData.title || "",
        slug: projectData.slug || "",
        description: projectData.description || "",
        thumbnail: projectData.thumbnail || "",
        status: projectData.status || "DRAFT",
        featured: projectData.featured || false,
        images: projectData.images?.join("\n") || "",
        year: projectData.year || "",
        client: projectData.client || "",
        location: projectData.location || "",
      });
    } catch (error) {
      toast.error("Failed to load project");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const payload = {
        ...formData,
        images: formData.images.split("\n").filter(Boolean),
      };
      await adminApi.updateProject(params.id as string, payload);
      toast.success("Project updated successfully");
      router.push("/projects");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update project");
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  const handleTitleChange = (title: string) => {
    setFormData((prev) => ({
      ...prev,
      title,
    }));
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
            <p className="mt-4 text-gray-600">Loading project...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!project) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-gray-600">Project not found</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl">
        <Breadcrumbs />
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Edit Project</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
              Basic Information
            </h2>

            <div className="space-y-4">
              {/* Title */}
              <div>
                <label className="label">Project Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  required
                  className="input"
                  placeholder="Luxury Villa Construction"
                />
              </div>

              {/* Slug */}
              <div>
                <label className="label">Slug *</label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, slug: e.target.value }))
                  }
                  required
                  className="input"
                  placeholder="luxury-villa-construction"
                />
                <p className="text-xs text-gray-500 mt-1">
                  URL-friendly identifier
                </p>
              </div>

              {/* Description */}
              <div>
                <label className="label">Description *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  required
                  rows={4}
                  className="input"
                  placeholder="Describe the project..."
                />
              </div>

              {/* Thumbnail URL */}
              <div>
                <label className="label">Thumbnail URL</label>
                <input
                  type="text"
                  value={formData.thumbnail}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      thumbnail: e.target.value,
                    }))
                  }
                  className="input"
                  placeholder="/uploads/projects/thumbnail.jpg"
                />
              </div>

              {/* Gallery Images */}
              <div>
                <label className="label">Gallery Images (one URL per line)</label>
                <textarea
                  value={formData.images}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, images: e.target.value }))
                  }
                  rows={4}
                  className="input"
                  placeholder="/uploads/projects/image1.jpg&#10;/uploads/projects/image2.jpg"
                />
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
              Project Details
            </h2>

            <div className="space-y-4">
              {/* Year */}
              <div>
                <label className="label">Year</label>
                <input
                  type="text"
                  value={formData.year}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, year: e.target.value }))
                  }
                  className="input"
                  placeholder="2024"
                />
              </div>

              {/* Client */}
              <div>
                <label className="label">Client</label>
                <input
                  type="text"
                  value={formData.client}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, client: e.target.value }))
                  }
                  className="input"
                  placeholder="Client name"
                />
              </div>

              {/* Location */}
              <div>
                <label className="label">Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      location: e.target.value,
                    }))
                  }
                  className="input"
                  placeholder="Cairo, Egypt"
                />
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
              Settings
            </h2>

            <div className="space-y-4">
              {/* Status */}
              <div>
                <label className="label">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, status: e.target.value }))
                  }
                  className="input"
                >
                  <option value="DRAFT">Draft</option>
                  <option value="PUBLISHED">Published</option>
                  <option value="ARCHIVED">Archived</option>
                </select>
              </div>

              {/* Featured */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="featured"
                  checked={formData.featured}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      featured: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label
                  htmlFor="featured"
                  className="ml-2 block text-sm text-gray-700"
                >
                  Feature this project on homepage
                </label>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button
              type="submit"
              disabled={saving}
              className="btn-primary flex items-center gap-2"
            >
              {saving ? (
                <>
                  <FaSpinner className="animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <FaSave />
                  Update Project
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => router.push("/projects")}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
