import AppName from "./components/AppName";
import Addtodo from "./components/Addtodo";
import TodoItem from "./components/TodoItem";
import TodoItem1 from "./components/TodoItem1";
import "./App.css";

function App() {
  return (
    <center className="todo_container">
      <AppName />
      <Addtodo />
      <div className="items_container">
        <TodoItem></TodoItem>
        <TodoItem1></TodoItem1>
      </div>
    </center>
  );
}

export default App;
