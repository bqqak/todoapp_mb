import './App.css'
import Header from './components/Header/Header'
import MainAction from './components/MainAction/MainAction.jsx'
import {createContext, useState, useEffect} from "react";

export const TaskContext = createContext();
function App() {
    
    const [tasks, setTasks] = useState(() => {
        const stored = localStorage.getItem('tasks');
        if (!stored) return [];
        try {
            return JSON.parse(stored);
        } catch (e) {
            return [];
        }
    })
    
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks])

    const addTask = (task) => {
        const newTask = {
            id: Date.now(),
            text: task,
            completed: false,
            createdAt: new Date()
        }
        setTasks([...tasks, newTask])
    }
    
    const toggleTask = (id) => {
        setTasks(tasks.map((task) => 
            task.id === id 
                ? { ...task, completed: !task.completed }
                : task
        ))
    }
    const handleDelete = () => {
        setTasks(tasks.filter((task) => task.completed === false));
    }
    const toggleEverything = () => {
        setTasks(tasks.map((task) => ({...task, completed: true})));
    }
    return (
        <TaskContext.Provider value={{tasks, addTask, toggleTask, handleDelete, toggleEverything}}>
            <div className='flex flex-column gap-20'>
                <Header />
                <MainAction />
            </div>
        </TaskContext.Provider>
    )
}

export default App
