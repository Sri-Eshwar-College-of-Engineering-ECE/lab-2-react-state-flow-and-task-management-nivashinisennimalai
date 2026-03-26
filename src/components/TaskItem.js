import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteTask, toggleTask, editTask } from "../redux/taskSlice";
import "./TaskItem.css";

function TaskItem({task}){

const dispatch = useDispatch();

const [isEditing,setIsEditing] = useState(false);
const [newText,setNewText] = useState(task.text);

const handleSave = () => {
  dispatch(editTask({id:task.id,newText}));
  setIsEditing(false);
}

return(

<div className="task-card">

<div className="task-info">

{isEditing ? (

<input
className="edit-input"
value={newText}
onChange={(e)=>setNewText(e.target.value)}
/>

) : (

<>
<h3>{task.text}</h3>

<p>Due: {new Date(task.dueDate).toLocaleDateString()}</p>
<p>Created: {new Date(task.createdAt).toLocaleDateString()}</p>
</>

)}

</div>

<div className="task-buttons">

{isEditing ? (

<button className="complete" onClick={handleSave}>
Save
</button>

) : (

<>
<button className="complete" onClick={()=>dispatch(deleteTask(task.id))}>
Complete
</button>

<button className="edit" onClick={()=>setIsEditing(true)}>
Edit
</button>
</>

)}

<button className="delete" onClick={()=>dispatch(deleteTask(task.id))}>
Delete
</button>

</div>

</div>

);

}

export default TaskItem;