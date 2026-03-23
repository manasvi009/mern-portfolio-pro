import axios from "axios";
import { mockPortfolio } from "../utils/mockPortfolio.js";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
});

export const setAuthToken = (token) => {
  if (token) api.defaults.headers.common.Authorization = `Bearer ${token}`;
  else delete api.defaults.headers.common.Authorization;
};

export const fetchPortfolio = async () => {
  try {
    return (await api.get("/public/portfolio")).data.data;
  } catch (_error) {
    return mockPortfolio;
  }
};
export const sendContactMessage = async (payload) => (await api.post("/contact", payload)).data;
export const loginAdmin = async (credentials) => (await api.post("/auth/login", credentials)).data;
export const fetchDashboard = async () => (await api.get("/admin/dashboard")).data.data;
export const updateProfile = async (payload) => (await api.put("/admin/profile", payload)).data;
export const createItem = async (collection, payload) => (await api.post(`/admin/${collection}`, payload)).data;
export const updateItem = async (collection, id, payload) => (await api.put(`/admin/${collection}/${id}`, payload)).data;
export const deleteItem = async (collection, id) => (await api.delete(`/admin/${collection}/${id}`)).data;
export const uploadFile = async (folder, file) => {
  const formData = new FormData();
  formData.append("file", file);
  return (await api.post(`/upload/${folder}`, formData, { headers: { "Content-Type": "multipart/form-data" } })).data.data;
};

export default api;
