import axiosInstance from "./axiosConfig";

export const getTodos = async () => {
    return await axiosInstance.get("/todos");
};
