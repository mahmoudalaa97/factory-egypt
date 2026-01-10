"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Breadcrumbs from "../../components/layout/Breadcrumbs";
import { adminApi } from "../../lib/api";
import { toast } from "sonner";
import { FaPlus } from "react-icons/fa";

export default function MilestonesPage() {
  const [milestones, setMilestones] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    year: "",
    title: "",
    description: "",
  });

  useEffect(() => {
    loadMilestones();
  }, []);

  const loadMilestones = async () => {
    try {
      const response = await adminApi.getMilestones();
      setMilestones(response.data || []);
    } catch (error) {
      toast.error("Failed to load milestones");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await adminApi.createMilestone(formData);
      toast.success("Milestone added");
      setShowForm(false);
      setFormData({ year: "", title: "", description: "" });
      loadMilestones();
    } catch (error) {
      toast.error("Failed to add milestone");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await adminApi.deleteMilestone(id);
      toast.success("Milestone deleted");
      loadMilestones();
    } catch (error) {
      toast.error("Failed to delete");
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-full">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl">
        <Breadcrumbs />

        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Company Milestones</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary flex items-center gap-2"
          >
            <FaPlus />
            Add Milestone
          </button>
        </div>

        {showForm && (
          <div className="card p-6 mb-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Year</label>
                <input
                  type="text"
                  value={formData.year}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, year: e.target.value }))
                  }
                  required
                  className="input"
                  placeholder="2024"
                />
              </div>
              <div>
                <label className="label">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, title: e.target.value }))
                  }
                  required
                  className="input"
                />
              </div>
              <div>
                <label className="label">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  required
                  rows={3}
                  className="input"
                />
              </div>
              <div className="flex gap-2">
                <button type="submit" className="btn-primary">
                  Add Milestone
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="space-y-4">
          {milestones.map((milestone) => (
            <div
              key={milestone.id}
              className="card p-6 flex items-start justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl font-bold text-primary-600">
                    {milestone.year}
                  </span>
                  <h3 className="text-lg font-semibold">{milestone.title}</h3>
                </div>
                <p className="text-gray-600">{milestone.description}</p>
              </div>
              <button
                onClick={() => handleDelete(milestone.id)}
                className="btn-ghost text-red-600 px-3 py-1 text-sm"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

        {milestones.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No milestones yet. Add your company's key achievements.
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
