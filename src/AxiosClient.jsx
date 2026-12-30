// src/AxiosClient.jsx
import axios from "axios";
import { getApiBaseUrl } from "./utils/urlSecurity";
import { clearLoginData } from "./utils/auth";

const AxiosClient = axios.create({
  baseURL: getApiBaseUrl(),
});

// Add global headers
AxiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token && token.trim()) {
    config.headers.Authorization = `Bearer ${token.trim()}`;
  }
  return config;
});

// Response interceptor for global 401 cleanup
AxiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearLoginData();
      if (typeof window !== "undefined" && window.location.pathname !== "/") {
        window.location.href = "/";
      }
    }
    return Promise.reject(error);
  }
);

export default AxiosClient;