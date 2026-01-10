"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Breadcrumbs from "../../components/layout/Breadcrumbs";
import { adminApi } from "../../lib/api";
import { toast } from "sonner";
import { format } from "date-fns";

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInquiries();
  }, []);

  const loadInquiries = async () => {
    try {
      const response = await adminApi.getContactSubmissions();
      setInquiries(response.data || []);
    } catch (error) {
      toast.error("Failed to load inquiries");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      await adminApi.updateContactStatus(id, status);
      toast.success("Status updated");
      loadInquiries();
    } catch (error) {
      toast.error("Failed to update status");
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
        <h1 className="text-3xl font-bold mb-6">Contact Inquiries</h1>

        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Subject</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {inquiries.length > 0 ? (
                  inquiries.map((inquiry) => (
                    <tr key={inquiry.id} className="hover:bg-gray-50">
                      <td>{inquiry.name}</td>
                      <td>{inquiry.email}</td>
                      <td>{inquiry.subject}</td>
                      <td>
                        <select
                          value={inquiry.status}
                          onChange={(e) =>
                            updateStatus(inquiry.id, e.target.value)
                          }
                          className="input py-1 text-sm"
                        >
                          <option value="NEW">New</option>
                          <option value="READ">Read</option>
                          <option value="REPLIED">Replied</option>
                          <option value="ARCHIVED">Archived</option>
                        </select>
                      </td>
                      <td className="text-sm text-gray-600">
                        {format(new Date(inquiry.createdAt), "MMM d, yyyy")}
                      </td>
                      <td>
                        <button className="btn-ghost p-2">View</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-gray-500">
                      No inquiries found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
