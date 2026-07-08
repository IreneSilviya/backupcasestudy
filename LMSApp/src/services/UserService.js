import axios from "axios";

const API_URL = "http://localhost:8081/users";

const authHeader = () => ({
    headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
    }
});

export const getAllUsers = () =>
    axios.get(API_URL, authHeader());