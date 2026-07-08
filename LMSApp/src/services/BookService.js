import axios from "axios";

const API_URL = "http://localhost:8081/books";


const getAuthHeader = () => ({
    headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
});


export const getAllBooks = () => {
    return axios.get(API_URL, getAuthHeader());
};


export const getBookById = (id) => {
    return axios.get(`${API_URL}/${id}`, getAuthHeader());
};