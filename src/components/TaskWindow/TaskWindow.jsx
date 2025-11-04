import React, {useState} from 'react';
import './css.css'

import {useContext} from "react";
import {TaskContext} from "../../App.jsx";

const TaskWindow = () => {
    const [taskText, setTaskText] = useState("")
    const { addTask } = useContext(TaskContext);
    const getData = () => {
        addTask(taskText.trim())
        setTaskText("")
    }
    return (
        <div className='window'>
            <textarea type="text"
                      placeholder={"Write"}
                      className='input'
                      value={taskText}
                      onChange={(e) => setTaskText((e.target.value))}
            />
            <button className={"btn"} onClick={getData}>Add</button>
        </div>
    );
};

export default TaskWindow;