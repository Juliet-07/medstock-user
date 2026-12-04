import axios from "axios";
import { SUBSCRIPTION_LOCKED_EVENT } from "@/lib/subscription";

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

// When the pharmacy's subscription has ended the API answers 403 with code SUBSCRIPTION_EXPIRED.
// Tell the app so it can send the manager to Billing (or show staff the locked screen).
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      error?.response?.status === 403 &&
      error.response.data?.code === "SUBSCRIPTION_EXPIRED"
    ) {
      window.dispatchEvent(new Event(SUBSCRIPTION_LOCKED_EVENT));
    }
    return Promise.reject(error);
  },
);

export default axiosInstance;
