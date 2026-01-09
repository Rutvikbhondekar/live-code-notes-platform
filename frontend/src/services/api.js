import axios from "axios";

// Create axios instance
const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

// Attach token to every request
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// AUTH
export const registerUser = (data) => API.post("/auth/register", data);
export const loginUser = (data) => API.post("/auth/login", data);

// NOTES
export const getNotes = () => API.get("/notes");
export const createNote = (data) => API.post("/notes", data);
export const getNoteById = (id) => API.get(`/notes/${id}`);
export const updateNote = (id, data) => API.put(`/notes/${id}`, data);

export default API;
