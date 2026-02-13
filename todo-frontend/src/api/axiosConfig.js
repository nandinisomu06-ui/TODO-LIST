import axios from "axios";

const USERNAME = "user";
const PASSWORD = "your-password";

const axiosInstance = axios.create({
    baseURL: "http://localhost:4040",
    headers: {
        "Authorization": "Basic " + btoa(`${USERNAME}:${PASSWORD}`),
        "Content-Type": "application/json"
    }
});

export default axiosInstance;
