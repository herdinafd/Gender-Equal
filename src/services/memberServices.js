import axios from "axios";

const API = "http://localhost:5000/api/user";
// ganti sesuai alamat backend Anda

export const getUser = () => {
    return axios.get(API);
};

export const createUser = (data) => {
    return axios.post(API, data);
};

export const updateUser = (id, data) => {
    return axios.put(`${API}/${id}`, data);
};

export const deleteUser = (id) => {
    return axios.delete(`${API}/${id}`);
};