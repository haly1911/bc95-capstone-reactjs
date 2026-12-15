import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://movienew.cybersoft.edu.vn/api",
  headers: {
    TokenCybersoft:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJCb290Y2FtcCA5NSIsIkhldEhhblN0cmluZyI6IjEwLzAyLzIwMjciLCJIZXRIYW5UaW1lIjoiMTgwMjIxNzYwMDAwMCIsIm5iZiI6MTc2ODQ5NjQwMCwiZXhwIjoxODAyMzY1MjAwfQ.hrxrVnEQyCd8xDMZw85Sn7uGJlcFV_SRlGDV_CsKJRs",
  },
});

axiosInstance.interceptors.request.use((config) => {
  const user = localStorage.getItem("user");
  if (user) {
    const { accessToken } = JSON.parse(user);
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

export default axiosInstance;
