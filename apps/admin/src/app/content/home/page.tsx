"use client";

import { useState } from "react";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import Breadcrumbs from "../../../components/layout/Breadcrumbs";
import { adminApi } from "../../../lib/api";
import { toast } from "sonner";

export default function HomeContentPage() {
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState({
    hero_title: "",
    hero_subtitle: "",
    cta_primary: "",
    cta_secondary: "",
  });

  const handleSave = async () => {
    setLoading(true);
    try {
      await adminApi.updatePageContent("home", { page_sections: content });
      toast.success("Home page content updated");
    } catch (error) {
      toast.error("Failed to update content");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl">
        <Breadcrumbs />
        <h1 className="text-3xl font-bold mb-6">Home Page Content</h1>

        <div className="card p-6 space-y-4">
          <div>
            <label className="label">Hero Title</label>
            <input
              type="text"
              value={content.hero_title}
              onChange={(e) =>
                setContent((prev) => ({ ...prev, hero_title: e.target.value }))
              }
              className="input"
            />
          </div>
          <div>
            <label className="label">Hero Subtitle</label>
            <textarea
              value={content.hero_subtitle}
              onChange={(e) =>
                setContent((prev) => ({
                  ...prev,
                  hero_subtitle: e.target.value,
                }))
              }
              rows={3}
              className="input"
            />
          </div>
          <div>
            <label className="label">Primary CTA</label>
            <input
              type="text"
              value={content.cta_primary}
              onChange={(e) =>
                setContent((prev) => ({ ...prev, cta_primary: e.target.value }))
              }
              className="input"
            />
          </div>
          <div>
            <label className="label">Secondary CTA</label>
            <input
              type="text"
              value={content.cta_secondary}
              onChange={(e) =>
                setContent((prev) => ({
                  ...prev,
                  cta_secondary: e.target.value,
                }))
              }
              className="input"
            />
          </div>
          <button
            onClick={handleSave}
            disabled={loading}
            className="btn-primary"
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
