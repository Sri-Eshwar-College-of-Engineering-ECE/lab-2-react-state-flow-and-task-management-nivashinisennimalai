import React from "react";
import { useSelector } from "react-redux";
import TaskItem from "./TaskItem";

function TaskList(){

const tasks = useSelector(state => state.tasks);

return(
<>
{tasks.map(task => (
<TaskItem key={task.id} task={task}/>
))}
</>
);

}

export default TaskList;