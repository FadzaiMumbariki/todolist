function TodoList({ todos, toggleTodo, deleteTodo }) {
  if (todos.length === 0) {
    return <p className="empty">No tasks added yet.</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map(function(todo) {
        return (
          <li key={todo.id} className="todo-item">
            <input
              type="checkbox"
              checked={todo.done}
              onChange={function() { toggleTodo(todo.id); }}
            />
            <span className={todo.done ? "done" : ""}>
              {todo.text}
            </span>
            <button
              className="delete-btn"
              onClick={function() { deleteTodo(todo.id); }}
            >
              Delete
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default TodoList;