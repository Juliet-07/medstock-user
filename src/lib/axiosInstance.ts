import axios from "axios";

const apiURL = import.meta.env.VITE_REACT_APP_BASE_URL;

const axiosInstance = axios.create({
  baseURL: apiURL,
});

// Attach token from localStorage automatically on every request
axiosInstance.interceptors.request.use((config) => {
  const raw = localStorage.getItem("pharmacy_auth");
  if (raw) {
    const { token } = JSON.parse(raw);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default axiosInstance;
