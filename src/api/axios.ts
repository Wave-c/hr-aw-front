import axios from "axios";
import { API_URL } from "../config";

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

let isRefreshing = false;
let queue: (() => void)[] = [];

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status !== 401) {
      return Promise.reject(error);
    }

    // защита от бесконечного цикла
    if (originalRequest._retry) {
      window.location.href = "/site/login";
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    // если refresh уже выполняется — ждём
    if (isRefreshing) {
      return new Promise((resolve) => {
        queue.push(() => resolve(api(originalRequest)));
      });
    }

    isRefreshing = true;

    try {
      await axios.post(
        `${API_URL}/user/auth/refresh`,
        {},
        { withCredentials: true }
      );

      // после refresh cookie обновились автоматически

      queue.forEach((cb) => cb());
      queue = [];

      return api(originalRequest);
    } catch (e) {
      window.location.href = "/site/login"; // редирект на login
      return Promise.reject(e);
    } finally {
      isRefreshing = false;
    }
  }
);

export default api;