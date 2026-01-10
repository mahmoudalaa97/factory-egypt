"use client";

import DashboardLayout from "../../../components/layout/DashboardLayout";
import Breadcrumbs from "../../../components/layout/Breadcrumbs";
import ServiceForm from "../../../components/services/ServiceForm";

export default function NewServicePage() {
  return (
    <DashboardLayout>
      <div className="max-w-4xl">
        <Breadcrumbs />
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Add New Service
        </h1>
        <ServiceForm />
      </div>
    </DashboardLayout>
  );
}
