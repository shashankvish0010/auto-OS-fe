import axios from "axios";

// ============================================================
// API Client Configuration
// ============================================================

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.aizen.os/api/v1";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor for Tenant ID / Auth
apiClient.interceptors.request.use(
  (config) => {
    // In a real app, we would get the tenant ID from a store or cookie
    // For now, we'll use a placeholder or read from env
    const tenantId = "e29b41d4-a716-4466-5544-000000000001";

    if (tenantId) {
      config.headers["x-tenant-id"] = tenantId;
    }

    // You could also add Authorization header here
    // const token = localStorage.getItem("auth-token");
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor for Global Error Handling
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || error.message || "An unexpected error occurred";
    const errors = error.response?.data?.errors || [];

    // You could trigger a toast or log to an error monitoring service here
    console.error(`[API Error] ${message}`, errors);

    return Promise.reject({
      message,
      errors,
      status: error.response?.status,
    });
  }
);
