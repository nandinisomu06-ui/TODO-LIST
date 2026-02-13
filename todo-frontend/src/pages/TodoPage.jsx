import CreateTodo from "../components/CreateTodo";
import TodoList from "../components/TodoList";

function TodoPage() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo Application</h1>

      <CreateTodo />
      <hr />
      <TodoList />
    </div>
  );
}

export default TodoPage;
