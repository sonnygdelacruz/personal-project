import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_URL_API || "http://localhost:4000",
  headers: {
    "Content-Type": "application/json",
  },
});
