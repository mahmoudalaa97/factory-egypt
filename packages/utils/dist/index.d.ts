export declare function generateSlug(text: string): string;
export declare function formatDate(date: Date): string;
export declare function validateEmail(email: string): boolean;
export declare function sanitizeFileName(fileName: string): string;
export declare function getFileExtension(filename: string): string;
export declare function formatFileSize(bytes: number): string;
export declare function debounce<T extends (...args: any[]) => any>(func: T, wait: number): (...args: Parameters<T>) => void;
export declare function throttle<T extends (...args: any[]) => any>(func: T, limit: number): (...args: Parameters<T>) => void;
export declare const constants: {
    readonly MAX_FILE_SIZE: number;
    readonly ALLOWED_IMAGE_TYPES: readonly ["image/jpeg", "image/png", "image/webp", "image/gif"];
    readonly ALLOWED_DOCUMENT_TYPES: readonly ["application/pdf"];
    readonly DEFAULT_IMAGE_QUALITY: 80;
};
//# sourceMappingURL=index.d.ts.map