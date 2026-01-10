export interface BaseEntity {
    id: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface User extends BaseEntity {
    email: string;
    name: string;
    role: "ADMIN" | "SUPER_ADMIN";
    avatar?: string;
    isActive: boolean;
    lastLogin?: Date;
}
export interface Service extends BaseEntity {
    title: string;
    slug: string;
    description: string;
    features: string[];
    icon?: string;
    thumbnail?: string;
    images: string[];
    order: number;
    status: "DRAFT" | "PUBLISHED";
}
export interface Project extends BaseEntity {
    title: string;
    slug: string;
    client?: string;
    description: string;
    year: number;
    featured: boolean;
    thumbnail?: string;
    images: string[];
    status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
}
export interface ContactSubmission extends BaseEntity {
    name: string;
    email: string;
    phone?: string;
    company?: string;
    subject: string;
    message: string;
    status: "NEW" | "READ" | "ARCHIVED";
    ipAddress?: string;
    readAt?: Date;
}
export interface Media extends BaseEntity {
    filename: string;
    originalName: string;
    path: string;
    mimeType: string;
    size: number;
    width?: number;
    height?: number;
    altText?: string;
    folder: string;
    uploadedBy?: string;
}
export interface PageContent extends BaseEntity {
    page: string;
    section: string;
    content: Record<string, any>;
    metaTitle?: string;
    metaDesc?: string;
    ogImage?: string;
    updatedBy?: string;
}
export interface Milestone extends BaseEntity {
    year: number;
    title: string;
    description: string;
    order: number;
    isVisible: boolean;
}
export interface Client extends BaseEntity {
    name: string;
    logo: string;
    website?: string;
    order: number;
    isVisible: boolean;
}
export interface SeoSettings extends BaseEntity {
    page: string;
    metaTitle: string;
    metaDescription: string;
    ogImage?: string;
    keywords: string[];
}
export interface ApiResponse<T> {
    data: T;
    message?: string;
}
export interface PaginatedResponse<T> {
    data: T[];
    meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}
export interface LoginRequest {
    email: string;
    password: string;
}
export interface LoginResponse {
    accessToken: string;
    user: User;
}
export interface FileUpload {
    file: File;
    folder?: string;
    altText?: string;
}
//# sourceMappingURL=index.d.ts.map