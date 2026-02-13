import axiosInstance from "./axiosConfig";

export const deleteTodo = async (id) => {
    return await axiosInstance.delete(`/todos/${id}`);
};
