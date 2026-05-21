import './App.css';
import { useState } from "react";
import Header from "./components/Header";
import TodoForm from "./components/Todoform";
import TodoList from "./components/Todolist";
import Timer from "./components/Timer";
import About from "./components/About";

function App() {
  const [todos, setTodos] = useState([]);

  function addTodo(text) {
    let newTodo = { id: Date.now(), text: text, done: false };
    setTodos([...todos, newTodo]);
  }

  function toggleTodo(id) {
    let updated = todos.map(function(todo) {
      if (todo.id === id) {
        return { ...todo, done: !todo.done };
      }
      return todo;
    });
    setTodos(updated);
  }

  function deleteTodo(id) {
    let remaining = todos.filter(function(todo) {
      return todo.id !== id;
    });
    setTodos(remaining);
  }

  return (
    <div className="app-container">
      <div className="card">
        <Header />
        <TodoForm addTodo={addTodo} />
        <TodoList todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />
        <Timer />
        <About />
      </div>
    </div>
  );
}

export default App;