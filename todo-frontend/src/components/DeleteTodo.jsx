import { deleteTodo } from "../api/deleteTodo";

function DeleteTodo({ id, refresh }) {

    const handleDelete = async () => {
        await deleteTodo(id);
        refresh(); // reload list after delete
    };

    return (
        <button onClick={handleDelete} style={{background:"red", color:"white"}}>
            Delete
        </button>
    );
}

export default DeleteTodo;
