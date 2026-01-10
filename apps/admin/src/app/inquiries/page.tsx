"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Breadcrumbs from "../../components/layout/Breadcrumbs";
import { adminApi } from "../../lib/api";
import { toast } from "sonner";
import { format } from "date-fns";
import { FaEye, FaTimes, FaDownload, FaFilter } from "react-icons/fa";

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [filteredInquiries, setFilteredInquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState<any>(null);
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    loadInquiries();
  }, []);

  useEffect(() => {
    filterInquiries();
  }, [inquiries, statusFilter]);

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

  const filterInquiries = () => {
    if (statusFilter === "all") {
      setFilteredInquiries(inquiries);
    } else {
      setFilteredInquiries(
        inquiries.filter((i) => i.status === statusFilter)
      );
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

  const handleExport = async () => {
    try {
      const data = await adminApi.exportContactSubmissions();
      const url = window.URL.createObjectURL(new Blob([data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `inquiries-${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success("Export successful");
    } catch (error) {
      toast.error("Failed to export");
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "NEW":
        return "badge-error";
      case "READ":
        return "badge-warning";
      case "REPLIED":
        return "badge-success";
      case "ARCHIVED":
        return "badge-gray";
      default:
        return "badge-gray";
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
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Contact Inquiries
            </h1>
            <p className="text-gray-600 mt-1">
              Manage customer inquiries and messages
            </p>
          </div>
          <button
            onClick={handleExport}
            className="btn-secondary flex items-center gap-2"
          >
            <FaDownload />
            Export CSV
          </button>
        </div>

        {/* Filter Bar */}
        <div className="card p-4 mb-6">
          <div className="flex items-center gap-4">
            <FaFilter className="text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input md:w-48"
            >
              <option value="all">All Status</option>
              <option value="NEW">New</option>
              <option value="READ">Read</option>
              <option value="REPLIED">Replied</option>
              <option value="ARCHIVED">Archived</option>
            </select>
            <span className="text-sm text-gray-600">
              Showing {filteredInquiries.length} of {inquiries.length} inquiries
            </span>
          </div>
        </div>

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
                {filteredInquiries.length > 0 ? (
                  filteredInquiries.map((inquiry) => (
                    <tr key={inquiry.id} className="hover:bg-gray-50">
                      <td className="font-medium">{inquiry.name}</td>
                      <td className="text-gray-600">{inquiry.email}</td>
                      <td className="max-w-xs truncate">{inquiry.subject}</td>
                      <td>
                        <select
                          value={inquiry.status}
                          onChange={(e) =>
                            updateStatus(inquiry.id, e.target.value)
                          }
                          className={`badge ${getStatusBadgeClass(inquiry.status)} cursor-pointer`}
                        >
                          <option value="NEW">New</option>
                          <option value="READ">Read</option>
                          <option value="REPLIED">Replied</option>
                          <option value="ARCHIVED">Archived</option>
                        </select>
                      </td>
                      <td className="text-sm text-gray-600">
                        {format(new Date(inquiry.createdAt), "MMM d, yyyy HH:mm")}
                      </td>
                      <td>
                        <button
                          onClick={() => setSelectedInquiry(inquiry)}
                          className="btn-ghost p-2 text-primary-600"
                          title="View Details"
                        >
                          <FaEye />
                        </button>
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

        {/* Detail Modal */}
        {selectedInquiry && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">
                  Inquiry Details
                </h3>
                <button
                  onClick={() => setSelectedInquiry(null)}
                  className="btn-ghost p-2 text-gray-500 hover:text-gray-700"
                >
                  <FaTimes />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">
                      Name
                    </label>
                    <p className="mt-1 text-gray-900">{selectedInquiry.name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">
                      Email
                    </label>
                    <p className="mt-1 text-gray-900">
                      <a
                        href={`mailto:${selectedInquiry.email}`}
                        className="text-primary-600 hover:underline"
                      >
                        {selectedInquiry.email}
                      </a>
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">
                      Phone
                    </label>
                    <p className="mt-1 text-gray-900">
                      {selectedInquiry.phone || "N/A"}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">
                      Date
                    </label>
                    <p className="mt-1 text-gray-900">
                      {format(
                        new Date(selectedInquiry.createdAt),
                        "MMM d, yyyy HH:mm"
                      )}
                    </p>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Subject
                  </label>
                  <p className="mt-1 text-gray-900 font-medium">
                    {selectedInquiry.subject}
                  </p>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-500">
                    Message
                  </label>
                  <div className="mt-1 p-4 bg-gray-50 rounded-lg">
                    <p className="text-gray-900 whitespace-pre-wrap">
                      {selectedInquiry.message}
                    </p>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-500 mb-2 block">
                    Update Status
                  </label>
                  <select
                    value={selectedInquiry.status}
                    onChange={(e) => {
                      updateStatus(selectedInquiry.id, e.target.value);
                      setSelectedInquiry({
                        ...selectedInquiry,
                        status: e.target.value,
                      });
                    }}
                    className="input"
                  >
                    <option value="NEW">New</option>
                    <option value="READ">Read</option>
                    <option value="REPLIED">Replied</option>
                    <option value="ARCHIVED">Archived</option>
                  </select>
                </div>
              </div>

              <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6 flex justify-end">
                <button
                  onClick={() => setSelectedInquiry(null)}
                  className="btn-secondary"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
