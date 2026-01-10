import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

// Create axios instance with default config
export const api = axios.create({
  baseURL: `${API_URL}/api`,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  withCredentials: true, // Important for cookies
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    // Try to get token from localStorage
    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response interceptor for error handling and token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If 401 and not already retried, try to refresh token
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshResponse = await axios.post(
          `${API_URL}/api/auth/refresh`,
          {},
          {
            withCredentials: true,
          },
        );

        const { access_token } = refreshResponse.data;

        if (typeof window !== "undefined") {
          localStorage.setItem("token", access_token);
        }

        originalRequest.headers.Authorization = `Bearer ${access_token}`;
        return api(originalRequest);
      } catch (refreshError) {
        // Refresh failed, redirect to login
        if (typeof window !== "undefined") {
          localStorage.removeItem("token");
          window.location.href = "/login";
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

// Admin API methods
export const adminApi = {
  // Auth
  login: async (email: string, password: string) => {
    const { data } = await api.post("/auth/login", { email, password });
    return data;
  },
  logout: async () => {
    const { data } = await api.post("/auth/logout");
    return data;
  },
  getProfile: async () => {
    const { data } = await api.get("/auth/profile");
    return data;
  },
  forgotPassword: async (email: string) => {
    const { data } = await api.post("/auth/forgot-password", { email });
    return data;
  },
  resetPassword: async (token: string, password: string) => {
    const { data } = await api.post("/auth/reset-password", {
      token,
      password,
    });
    return data;
  },

  // Services
  getServices: async () => {
    const { data } = await api.get("/services/admin");
    return data;
  },
  getService: async (id: string) => {
    const { data } = await api.get(`/services/admin/${id}`);
    return data;
  },
  createService: async (serviceData: any) => {
    const { data } = await api.post("/services", serviceData);
    return data;
  },
  updateService: async (id: string, serviceData: any) => {
    const { data } = await api.put(`/services/${id}`, serviceData);
    return data;
  },
  deleteService: async (id: string) => {
    const { data } = await api.delete(`/services/${id}`);
    return data;
  },

  // Projects
  getProjects: async (params?: any) => {
    const { data } = await api.get("/projects/admin", { params });
    return data;
  },
  getProject: async (id: string) => {
    const { data } = await api.get(`/projects/admin/${id}`);
    return data;
  },
  createProject: async (projectData: any) => {
    const { data } = await api.post("/projects", projectData);
    return data;
  },
  updateProject: async (id: string, projectData: any) => {
    const { data } = await api.put(`/projects/${id}`, projectData);
    return data;
  },
  deleteProject: async (id: string) => {
    const { data } = await api.delete(`/projects/${id}`);
    return data;
  },

  // Content
  getPageContent: async (page: string) => {
    const { data } = await api.get(`/content/page/${page}`);
    return data;
  },
  updatePageContent: async (page: string, content: any) => {
    const { data } = await api.put(`/content/page/${page}`, content);
    return data;
  },
  getMilestones: async () => {
    const { data } = await api.get("/content/milestones/admin");
    return data;
  },
  createMilestone: async (milestoneData: any) => {
    const { data } = await api.post("/content/milestones", milestoneData);
    return data;
  },
  updateMilestone: async (id: string, milestoneData: any) => {
    const { data } = await api.put(`/content/milestones/${id}`, milestoneData);
    return data;
  },
  deleteMilestone: async (id: string) => {
    const { data } = await api.delete(`/content/milestones/${id}`);
    return data;
  },
  getClients: async () => {
    const { data } = await api.get("/content/clients/admin");
    return data;
  },
  createClient: async (clientData: any) => {
    const { data } = await api.post("/content/clients", clientData);
    return data;
  },
  updateClient: async (id: string, clientData: any) => {
    const { data } = await api.put(`/content/clients/${id}`, clientData);
    return data;
  },
  deleteClient: async (id: string) => {
    const { data } = await api.delete(`/content/clients/${id}`);
    return data;
  },

  // Contact Submissions
  getContactSubmissions: async (params?: any) => {
    const { data } = await api.get("/contact", { params });
    return data;
  },
  getContactSubmission: async (id: string) => {
    const { data } = await api.get(`/contact/${id}`);
    return data;
  },
  updateContactStatus: async (id: string, status: string) => {
    const { data } = await api.patch(`/contact/${id}/status`, { status });
    return data;
  },
  exportContactSubmissions: async () => {
    const { data } = await api.get("/contact/export", { responseType: "blob" });
    return data;
  },

  // Media
  getMedia: async (params?: any) => {
    const { data } = await api.get("/media", { params });
    return data;
  },
  uploadMedia: async (file: File, folder: string, altText?: string) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);
    if (altText) formData.append("altText", altText);

    const { data } = await api.post("/media/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data;
  },
  updateMedia: async (id: string, updates: any) => {
    const { data } = await api.put(`/media/${id}`, updates);
    return data;
  },
  deleteMedia: async (id: string) => {
    const { data } = await api.delete(`/media/${id}`);
    return data;
  },

  // SEO
  getSeoSettings: async (page?: string) => {
    const { data } = await api.get("/seo", { params: { page } });
    return data;
  },
  updateSeoSettings: async (page: string, settings: any) => {
    const { data } = await api.put(`/seo/${page}`, settings);
    return data;
  },

  // Users
  getUsers: async () => {
    const { data } = await api.get("/users");
    return data;
  },
  getUser: async (id: string) => {
    const { data } = await api.get(`/users/${id}`);
    return data;
  },
  createUser: async (userData: any) => {
    const { data } = await api.post("/users", userData);
    return data;
  },
  updateUser: async (id: string, userData: any) => {
    const { data } = await api.put(`/users/${id}`, userData);
    return data;
  },
  deleteUser: async (id: string) => {
    const { data } = await api.delete(`/users/${id}`);
    return data;
  },
};

export default api;
