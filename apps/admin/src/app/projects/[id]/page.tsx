"use client";

import DashboardLayout from "../../../components/layout/DashboardLayout";
import Breadcrumbs from "../../../components/layout/Breadcrumbs";

export default function EditProjectPage() {
  return (
    <DashboardLayout>
      <div className="max-w-4xl">
        <Breadcrumbs />
        <h1 className="text-3xl font-bold mb-6">Edit Project</h1>
        <div className="card p-6">
          <p className="text-gray-600">
            Project edit form (similar to new project)
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}
