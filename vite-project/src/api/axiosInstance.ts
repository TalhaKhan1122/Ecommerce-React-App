import axios from "axios";

// Main Axios instance
const axiosInstance = axios.create({
  baseURL: `${import.meta.env.VITE_PORT}/api/`,
});

// Separate instance to avoid interceptor loops
const refreshAxios = axios.create(); // no interceptors

const getAccessToken = () => localStorage.getItem("token");

// Request interceptor: add Authorization header
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Use plain Axios to avoid calling this interceptor again
        const response = await refreshAxios.post(
          "http://localhost:4002/api/cart/refreshToken",
          {
            token: getAccessToken(), // assuming token acts as a refresh token
          }
        );
        console.log("response of refreshtoken", response);
        const newAccessToken = response.data.accessToken;

        // Update token in storage
        localStorage.setItem("token", newAccessToken);

        // Retry original request with new token
        originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        console.error("Refresh token failed:", refreshError);
        // localStorage.removeItem("token");
        // window.location.href = "/login"; // redirect to login if refresh fails
      }
    }

    return Promise.reject(error);
  }
);

export { axiosInstance };
