import axiosInstance from "./axiosConfig";

export const createTodo = async (todo) => {
    return await axiosInstance.post("/todos", todo);
};
