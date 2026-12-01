import axios from "axios";



const api = axios.create({
  baseURL: "https://api.hybridlp.com/api",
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
