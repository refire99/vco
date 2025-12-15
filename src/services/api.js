import axios from "axios";

export const API_BASE =
  import.meta.env.VITE_API_BASE ?? "https://mock.voooch.local/api";

export const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 5000,
});

export const simulate = async (cb) => cb();

