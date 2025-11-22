import React from 'react';
import style from './addToDo.module.css';

const AddToDoItem = () => {
  return (
    <div className={style.add_to_do}>
        <div className={style.input_group}>
  <input type="text" name="text" placeholder='Add Task' autoComplete= "off" className={style.input}/>
</div>
    </div>
  )
}

export default AddToDoItem;