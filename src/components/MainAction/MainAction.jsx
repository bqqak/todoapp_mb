import {TaskContext} from "../../App.jsx";
import {useContext} from "react";
function MainAction() {
    const { tasks, toggleTask, handleDelete, toggleEverything } = useContext(TaskContext);
    
    return (
        <div className='flex flex-col min-h-screen'>
            <p className='text-4xl mt-10'>ToDoApp</p>
            <p className='text-4xl text-amber-900 mt-10 mb-10'>Your tasks:</p>
            <ul className='list-none'>
                {tasks.map((task) => (
                    <li key={task.id} className='flex items-center gap-2'>
                        <input 
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => toggleTask(task.id)}
                        />
                        <span 
                            className='text-xl font-mono'
                            style={{ textDecoration: task.completed ? "line-through" : "none" }}
                        >
                            {task.text}
                        </span>
                    </li>
                ))}
            </ul>
            <div className='flex mt-auto gap-10 mb-10'>
                <button className='bg-amber-500 p-10 text-xl' onClick={toggleEverything}>Solved Everything</button>
                <button className='bg-blue-500 p-10 text-xl' onClick={handleDelete}>Delete</button>
            </div>
        </div>
    )
}

export default MainAction;