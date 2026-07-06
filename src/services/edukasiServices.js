import axios from "axios";

const API = "http://localhost:5000/api/edukasi-detail";

export const getEdukasiDetail = async (id) => {
  const res = await axios.get(`${API}/${id}`);
  return res.data;
};