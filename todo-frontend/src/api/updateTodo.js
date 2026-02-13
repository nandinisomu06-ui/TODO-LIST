import axiosInstance from "./axiosConfig";

export const updateTodo = async (id, todo) => {
    return await axiosInstance.put(`/todos/${id}`, todo);
};
