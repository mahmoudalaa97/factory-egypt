"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import Breadcrumbs from "../../../components/layout/Breadcrumbs";
import ServiceForm from "../../../components/services/ServiceForm";
import { adminApi } from "../../../lib/api";
import { toast } from "sonner";

export default function EditServicePage() {
  const params = useParams();
  const [service, setService] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadService();
  }, [params.id]);

  const loadService = async () => {
    try {
      const response = await adminApi.getService(params.id as string);
      setService(response.data);
    } catch (error) {
      toast.error("Failed to load service");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
            <p className="mt-4 text-gray-600">Loading service...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!service) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-gray-600">Service not found</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl">
        <Breadcrumbs />
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Edit Service</h1>
        <ServiceForm service={service} isEdit={true} />
      </div>
    </DashboardLayout>
  );
}
