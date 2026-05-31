import axios, { AxiosError } from "axios";

/**
 * Cookie-based axios client.
 * Backend reads JWT from req.cookies["accessToken"].
 * We use Vite proxy (/api) to avoid CORS/cookie issues in the browser.
 */
export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL, 
   withCredentials: true,
  timeout: 10_000,
  headers: { "Content-Type": "application/json" },
});


// Optional: small error log (no logout/redirect here)
http.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // You can uncomment for debugging:
    // console.log("[HTTP ERROR]", error.response?.status, error.config?.url);
    return Promise.reject(error);
  }
);
