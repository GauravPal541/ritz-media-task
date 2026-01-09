import axios from "axios";

const API_URL = "http://localhost:8080/api/v1"; // adjust if needed

export const getBlogs = async () => {
  const res = await axios.get(`${API_URL}/blogs`);
  return res.data;
};

export const createBlog = async (payload) => {
  return axios.post(`${API_URL}/blog`, payload);
};
