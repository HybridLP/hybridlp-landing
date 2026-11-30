import axios from "axios";

const isLocalhost =
  typeof window !== "undefined" &&
  (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");

const baseURL =
  import.meta.env.VITE_API_URL ||
  (isLocalhost ? "/api" : "https://api.hybridlp.com/api");

const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.error ||
      error?.response?.data?.message ||
      error?.message ||
      "Network error. Please try again.";
    return Promise.reject(Object.assign(error, { friendlyMessage: message }));
  }
);

export default api;
