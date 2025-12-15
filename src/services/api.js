import axios from "axios";

// Базовый URL API (можно переопределить через VITE_API_BASE)
export const API_BASE =
  import.meta.env.VITE_API_BASE ?? "https://vco.cloudrefire.ru/api/";

export const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
});

// Автоматически пробрасываем токен из localStorage
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("voooch_token");
  if (token) {
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${token}`,
    };
  }
  return config;
});

// Приводим ошибки к человекочитаемому виду
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const apiMessage =
      error.response?.data?.error?.message ||
      error.response?.data?.message ||
      error.message ||
      "Произошла ошибка запроса";
    return Promise.reject(new Error(apiMessage));
  },
);

/**
 * Универсальный запрос к API Voooch с учетом формата (type/action через query).
 */
export async function apiRequest({
  type,
  action,
  method = "GET",
  query = {},
  data,
  headers = {},
  isFormData = false,
}) {
  const params = {
    type,
    action,
    ...Object.fromEntries(
      Object.entries(query).filter(([, value]) => value !== undefined && value !== null),
    ),
  };

  const config = {
    url: "/",
    method,
    params,
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...headers,
    },
  };

  if (data !== undefined && method !== "GET") {
    config.data = isFormData ? data : JSON.stringify(data);
  }

  const response = await apiClient.request(config);
  return response.data;
}

