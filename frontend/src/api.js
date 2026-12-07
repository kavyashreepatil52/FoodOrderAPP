import axios from "axios";
const host = window.location.hostname === "localhost" ? "127.0.0.1" : window.location.hostname;
const api = axios.create({ baseURL: import.meta.env.VITE_API || `http://${host}:8000/api` });
api.interceptors.request.use((c) => { const t = localStorage.getItem("access"); if (t) c.headers.Authorization = `Bearer ${t}`; return c; });
export const err = (e) => { const d = e?.response?.data; return d?.detail || (d && Object.values(d).flat().join(" ")) || "Something went wrong. Please try again."; };
export default api;
