import { useState } from "react";
import style from "./todoList.module.css";
import AddToDoItem from "../addToDo";

const TodoListTable = () => {
  const [isAddTodo, setisAddToDo] = useState(false);
  const handleAddToDo = () => {
    setisAddToDo(true);
  };
  return (
    <>
      <div className={style.main_div}>TodoListTable</div>
      <div className={style.sub_div}>
        <h1>Hi, PrithiviRaj🖐️</h1>
        <button onClick={handleAddToDo}>Add ToDo List</button>

        <input placeholder="Search" className={style.input_style} type="text" />
      </div>
      {isAddTodo && <AddToDoItem />}
    </>
  );
};

export default TodoListTable;
