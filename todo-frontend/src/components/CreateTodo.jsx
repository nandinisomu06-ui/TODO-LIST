import { useState } from "react";
import { createTodo } from "../api/createTodo";

function CreateTodo() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newTodo = {
      title,
      description,
      completed: false
    };

    await createTodo(newTodo);

    setTitle("");
    setDescription("");

    window.location.reload(); // simple refresh for now
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Todo</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <br /><br />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <br /><br />

      <button type="submit">Add</button>
    </form>
  );
}

export default CreateTodo;
