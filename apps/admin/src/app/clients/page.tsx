"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Breadcrumbs from "../../components/layout/Breadcrumbs";
import { adminApi } from "../../lib/api";
import { toast } from "sonner";
import { FaPlus } from "react-icons/fa";
import Image from "next/image";

export default function ClientsPage() {
  const [clients, setClients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", logo: "", website: "" });

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    try {
      const response = await adminApi.getClients();
      setClients(response.data || []);
    } catch (error) {
      toast.error("Failed to load clients");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await adminApi.createClient(formData);
      toast.success("Client added");
      setShowForm(false);
      setFormData({ name: "", logo: "", website: "" });
      loadClients();
    } catch (error) {
      toast.error("Failed to add client");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await adminApi.deleteClient(id);
      toast.success("Client deleted");
      loadClients();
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
      <div className="max-w-7xl">
        <Breadcrumbs />

        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Client Logos</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary flex items-center gap-2"
          >
            <FaPlus />
            Add Client
          </button>
        </div>

        {showForm && (
          <div className="card p-6 mb-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Client Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  required
                  className="input"
                />
              </div>
              <div>
                <label className="label">Logo URL</label>
                <input
                  type="text"
                  value={formData.logo}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, logo: e.target.value }))
                  }
                  required
                  className="input"
                />
              </div>
              <div>
                <label className="label">Website (optional)</label>
                <input
                  type="url"
                  value={formData.website}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      website: e.target.value,
                    }))
                  }
                  className="input"
                />
              </div>
              <div className="flex gap-2">
                <button type="submit" className="btn-primary">
                  Add Client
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

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {clients.map((client) => (
            <div key={client.id} className="card p-4 relative group">
              <div className="aspect-video relative bg-gray-100 rounded mb-2">
                <Image
                  src={client.logo}
                  alt={client.name}
                  fill
                  className="object-contain p-2"
                />
              </div>
              <p className="text-sm text-center truncate">{client.name}</p>
              <button
                onClick={() => handleDelete(client.id)}
                className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 text-xs rounded opacity-0 group-hover:opacity-100 transition"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

        {clients.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No clients yet. Add your first client logo.
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
