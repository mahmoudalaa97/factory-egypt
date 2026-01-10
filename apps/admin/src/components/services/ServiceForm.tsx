"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { adminApi } from "../../lib/api";
import { toast } from "sonner";
import { FaSave, FaSpinner } from "react-icons/fa";

interface ServiceFormProps {
  service?: any;
  isEdit?: boolean;
}

export default function ServiceForm({
  service,
  isEdit = false,
}: ServiceFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: service?.title || "",
    slug: service?.slug || "",
    description: service?.description || "",
    icon: service?.icon || "",
    thumbnail: service?.thumbnail || "",
    status: service?.status || "DRAFT",
    featured: service?.featured || false,
    features: service?.features?.join("\n") || "",
    images: service?.images?.join("\n") || "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        ...formData,
        features: formData.features.split("\n").filter(Boolean),
        images: formData.images.split("\n").filter(Boolean),
      };

      if (isEdit && service?.id) {
        await adminApi.updateService(service.id, payload);
        toast.success("Service updated successfully");
      } else {
        await adminApi.createService(payload);
        toast.success("Service created successfully");
      }

      router.push("/services");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to save service");
    } finally {
      setLoading(false);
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
      slug: isEdit ? prev.slug : generateSlug(title),
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">
          Basic Information
        </h2>

        <div className="space-y-4">
          {/* Title */}
          <div>
            <label className="label">Service Title *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              required
              className="input"
              placeholder="Web Development"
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
              placeholder="web-development"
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
              placeholder="Describe your service..."
            />
          </div>

          {/* Icon URL */}
          <div>
            <label className="label">Icon URL</label>
            <input
              type="text"
              value={formData.icon}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, icon: e.target.value }))
              }
              className="input"
              placeholder="/uploads/icons/web-dev.svg"
            />
          </div>

          {/* Thumbnail URL */}
          <div>
            <label className="label">Thumbnail URL</label>
            <input
              type="text"
              value={formData.thumbnail}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, thumbnail: e.target.value }))
              }
              className="input"
              placeholder="/uploads/services/thumbnail.jpg"
            />
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">
          Features & Images
        </h2>

        <div className="space-y-4">
          {/* Features */}
          <div>
            <label className="label">Features (one per line)</label>
            <textarea
              value={formData.features}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, features: e.target.value }))
              }
              rows={6}
              className="input"
              placeholder="Responsive Design&#10;Modern Technologies&#10;Fast Performance"
            />
          </div>

          {/* Images */}
          <div>
            <label className="label">Gallery Images (one URL per line)</label>
            <textarea
              value={formData.images}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, images: e.target.value }))
              }
              rows={4}
              className="input"
              placeholder="/uploads/services/image1.jpg&#10;/uploads/services/image2.jpg"
            />
          </div>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Settings</h2>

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
            </select>
          </div>

          {/* Featured */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="featured"
              checked={formData.featured}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, featured: e.target.checked }))
              }
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <label
              htmlFor="featured"
              className="ml-2 block text-sm text-gray-700"
            >
              Feature this service on homepage
            </label>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <button
          type="submit"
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
              {isEdit ? "Update Service" : "Create Service"}
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => router.push("/services")}
          className="btn-secondary"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
