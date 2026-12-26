
import axios from "axios";

const api = axios.create({
  baseURL:
  //  "http://localhost:8080/api"

  // process.env.REACT_APP_API_URL || "http://localhost:8080/api"

  import.meta.env.VITE_API_URL || "http://localhost:8080/api",
});


api.interceptors.request.use(
  (config) => {
    const token = 
    localStorage.getItem("token");
    // localStorage.removeItem("token")
    if (!token) console.warn("No token found in localStorage!");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;