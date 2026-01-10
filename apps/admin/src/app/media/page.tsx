"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Breadcrumbs from "../../components/layout/Breadcrumbs";
import { adminApi } from "../../lib/api";
import { toast } from "sonner";
import { FaUpload, FaTrash } from "react-icons/fa";
import Image from "next/image";

export default function MediaPage() {
  const [media, setMedia] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadMedia();
  }, []);

  const loadMedia = async () => {
    try {
      const response = await adminApi.getMedia();
      setMedia(response.data || []);
    } catch (error) {
      toast.error("Failed to load media");
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        await adminApi.uploadMedia(file, "general");
      }
      toast.success("Files uploaded");
      loadMedia();
    } catch (error) {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await adminApi.deleteMedia(id);
      toast.success("Media deleted");
      loadMedia();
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
          <h1 className="text-3xl font-bold">Media Library</h1>
          <label className="btn-primary cursor-pointer flex items-center gap-2">
            <FaUpload />
            {uploading ? "Uploading..." : "Upload Files"}
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleUpload}
              className="hidden"
              disabled={uploading}
            />
          </label>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {media.map((item) => (
            <div key={item.id} className="card p-2 relative group">
              <div className="aspect-square relative bg-gray-100 rounded mb-2">
                <Image
                  src={item.url}
                  alt={item.altText || "Media"}
                  fill
                  className="object-cover rounded"
                />
              </div>
              <p className="text-xs text-gray-600 truncate">{item.altText}</p>
              <button
                onClick={() => handleDelete(item.id)}
                className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded opacity-0 group-hover:opacity-100 transition"
              >
                <FaTrash className="text-xs" />
              </button>
            </div>
          ))}
        </div>

        {media.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No media files yet. Upload some files to get started.
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
