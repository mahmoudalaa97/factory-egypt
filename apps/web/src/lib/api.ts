import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

// Create axios instance with default config
export const api = axios.create({
  baseURL: `${API_URL}/api`,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  },
);

// API methods for public endpoints
export const publicApi = {
  // Services
  getServices: async () => {
    const { data } = await api.get("/services");
    return data;
  },
  getServiceBySlug: async (slug: string) => {
    const { data } = await api.get(`/services/${slug}`);
    return data;
  },

  // Projects
  getProjects: async (params?: {
    page?: number;
    limit?: number;
    service?: string;
    year?: number;
  }) => {
    const { data } = await api.get("/projects", { params });
    return data;
  },
  getProjectBySlug: async (slug: string) => {
    const { data } = await api.get(`/projects/${slug}`);
    return data;
  },

  // Content
  getPageContent: async (page: string) => {
    const { data } = await api.get(`/content/page/${page}`);
    return data;
  },
  getMilestones: async () => {
    const { data } = await api.get("/content/milestones");
    return data;
  },
  getClients: async () => {
    const { data } = await api.get("/content/clients");
    return data;
  },

  // Contact
  submitContact: async (formData: {
    name: string;
    email: string;
    phone?: string;
    company?: string;
    message: string;
    recaptchaToken: string;
  }) => {
    const { data } = await api.post("/contact", formData);
    return data;
  },

  // SEO
  getSeoSettings: async (page?: string) => {
    const { data } = await api.get("/seo", { params: { page } });
    return data;
  },
};

export default api;
