import axios from "axios";

const getApiBaseUrl = () => {
  const envBase = (import.meta.env.VITE_API_URL || "").trim();
  const fallback = "http://localhost:5000/api";

  if (!envBase) return fallback;

  const sanitized = envBase.replace(/\/+$/, "");
  return sanitized.endsWith("/api") ? sanitized : `${sanitized}/api`;
};

const API = axios.create({
  baseURL: getApiBaseUrl(),
});

API.interceptors.request.use((request) => {
  const token = localStorage.getItem("token");
  if (token) {
    request.headers.Authorization = `Bearer ${token}`;
  }
  return request;
});

export default API;