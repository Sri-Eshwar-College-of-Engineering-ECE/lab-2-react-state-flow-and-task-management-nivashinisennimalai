import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/taskSlice";
import "./TaskInput.css";

function TaskInput(){

const [task,setTask] = useState("");
const [dueDate,setDueDate] = useState("");

const dispatch = useDispatch();

const handleAdd = () => {

if(task && dueDate){
dispatch(addTask({text:task,dueDate}));
setTask("");
setDueDate("");
}

}

return(

<div className="task-input">

<input
type="text"
placeholder="Enter task"
value={task}
onChange={(e)=>setTask(e.target.value)}
/>

<input
type="date"
value={dueDate}
onChange={(e)=>setDueDate(e.target.value)}
/>

<button onClick={handleAdd}>
Add Task
</button>

</div>

);

}

export default TaskInput;