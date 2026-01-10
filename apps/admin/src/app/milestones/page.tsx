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
  const [editingId, setEditingId] = useState<string | null>(null);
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
      if (editingId) {
        await adminApi.updateMilestone(editingId, formData);
        toast.success("Milestone updated");
      } else {
        await adminApi.createMilestone(formData);
        toast.success("Milestone added");
      }
      setShowForm(false);
      setEditingId(null);
      setFormData({ year: "", title: "", description: "" });
      loadMilestones();
    } catch (error) {
      toast.error(editingId ? "Failed to update milestone" : "Failed to add milestone");
    }
  };

  const handleEdit = (milestone: any) => {
    setEditingId(milestone.id);
    setFormData({
      year: milestone.year,
      title: milestone.title,
      description: milestone.description,
    });
    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ year: "", title: "", description: "" });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this milestone?")) return;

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
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Company Milestones</h1>
            <p className="text-gray-600 mt-1">Manage company achievements and timeline</p>
          </div>
          <button
            onClick={() => {
              setShowForm(!showForm);
              if (showForm) handleCancelEdit();
            }}
            className="btn-primary flex items-center gap-2"
          >
            <FaPlus />
            Add Milestone
          </button>
        </div>

        {showForm && (
          <div className="card p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {editingId ? "Edit Milestone" : "Add New Milestone"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Year *</label>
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
                <label className="label">Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, title: e.target.value }))
                  }
                  required
                  className="input"
                  placeholder="Major Achievement"
                />
              </div>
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
                  rows={3}
                  className="input"
                  placeholder="Describe the milestone..."
                />
              </div>
              <div className="flex gap-2">
                <button type="submit" className="btn-primary">
                  {editingId ? "Update Milestone" : "Add Milestone"}
                </button>
                <button
                  type="button"
                  onClick={handleCancelEdit}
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
              className="card p-6 flex items-start justify-between hover:shadow-lg transition"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl font-bold text-primary-600">
                    {milestone.year}
                  </span>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {milestone.title}
                  </h3>
                </div>
                <p className="text-gray-600">{milestone.description}</p>
              </div>
              <div className="flex gap-2 ml-4">
                <button
                  onClick={() => handleEdit(milestone)}
                  className="btn-ghost text-primary-600 px-3 py-1 text-sm hover:bg-primary-50"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(milestone.id)}
                  className="btn-ghost text-red-600 px-3 py-1 text-sm hover:bg-red-50"
                >
                  Delete
                </button>
              </div>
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
