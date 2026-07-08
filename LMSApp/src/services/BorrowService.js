import axios from "axios";

const API_URL = "http://localhost:8081/borrowRecords";

export const borrowBook = (borrowData) => {

    const token = localStorage.getItem("token");

    return axios.post(
        `${API_URL}/borrow`,
        borrowData,
        {
            headers:{
                Authorization:`Bearer ${token}`
            }
        }
    );
};