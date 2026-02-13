import { useEffect, useState } from "react";
import { getTodos } from "../api/getTodos";
import DeleteTodo from "./DeleteTodo";
import UpdateTodo from "./UpdateTodo";



function TodoList() {

    const [todos, setTodos] = useState([]);

    const loadTodos = async () => {
        const res = await getTodos();
        setTodos(res.data);
    };

    useEffect(() => {
        loadTodos();
    }, []);

    return (
        <div>
            <h2>Todo List</h2>
    {todos.map(todo => (
    <div key={todo.id} style={{border:"1px solid gray", padding:"10px", margin:"10px"}}>

        <h3>{todo.title}</h3>

        <p><b>Description:</b> {todo.description}</p>

        <p><b>Status:</b> {todo.completed ? "Done ✅" : "Pending ⏳"}</p>

        <UpdateTodo todo={todo} refresh={loadTodos} />
        <DeleteTodo id={todo.id} refresh={loadTodos} />

    </div>
))}

        </div>
    );
}

export default TodoList;
