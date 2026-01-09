export declare const appConfig: {
    readonly name: "Factory Egypt";
    readonly version: "1.0.0";
    readonly description: "Supplies & Industrial Services";
};
export declare const envConfig: {
    readonly nodeEnv: string;
    readonly isProduction: boolean;
    readonly isDevelopment: boolean;
};
export declare const apiConfig: {
    readonly baseUrl: string;
    readonly timeout: 10000;
    readonly retryAttempts: 3;
};
export declare const databaseConfig: {
    readonly url: string;
    readonly maxConnections: 10;
};
export declare const fileConfig: {
    readonly maxFileSize: number;
    readonly allowedTypes: readonly ["image/jpeg", "image/png", "image/webp", "image/gif", "application/pdf"];
    readonly uploadPath: string;
};
//# sourceMappingURL=index.d.ts.map