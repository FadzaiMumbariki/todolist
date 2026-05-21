import { useState } from "react";

function TodoForm({ addTodo }) {
  const [input, setInput] = useState("");

  function handleAdd() {
    if (input === "") {
      alert("Please enter a task");
      return;
    }
    addTodo(input);
    setInput("");
  }

  return (
    <div className="todo-form">
      <input
        type="text"
        placeholder="Enter a task..."
        value={input}
        onChange={function(e) { setInput(e.target.value); }}
        onKeyDown={function(e) { if (e.key === "Enter") handleAdd(); }}
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default TodoForm;