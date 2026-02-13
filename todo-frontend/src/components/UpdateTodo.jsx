import { useState } from "react";
import { updateTodo } from "../api/updateTodo";

function UpdateTodo({ todo, refresh }) {

    const [editing, setEditing] = useState(false);
    const [title, setTitle] = useState(todo.title);
    const [description, setDescription] = useState(todo.description);
    const [completed, setCompleted] = useState(todo.completed);

    const handleUpdate = async () => {
        await updateTodo(todo.id, { title, description, completed });
        setEditing(false);
        refresh();
    };

    if (!editing)
        return <button onClick={() => setEditing(true)}>Edit</button>;

    return (
        <div style={{border:"1px solid blue", padding:"10px", marginTop:"5px"}}>
            <input
                value={title}
                onChange={(e)=>setTitle(e.target.value)}
                placeholder="Title"
            />

            <br/>

            <input
                value={description}
                onChange={(e)=>setDescription(e.target.value)}
                placeholder="Description"
            />

            <br/>

            <label>
                Completed:
                <input
                    type="checkbox"
                    checked={completed}
                    onChange={(e)=>setCompleted(e.target.checked)}
                />
            </label>

            <br/>

            <button onClick={handleUpdate}>Save</button>
            <button onClick={()=>setEditing(false)}>Cancel</button>
        </div>
    );
}

export default UpdateTodo;
