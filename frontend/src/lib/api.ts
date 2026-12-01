import axios from 'axios';

const url = import.meta.env.VITE_API_URL;


const apiClient = axios.create({
    baseURL: url,
    timeout: 10000,
    headers:  {
        "Content-Type": "application/json",
    },

})

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default apiClient;