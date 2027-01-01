import axios from "axios";

const api = axios.create({ baseURL: "http://127.0.0.1:8000/api/" });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  const isPublic = /auth\/(login|register)/.test(config.url);
  if (token && !isPublic) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;