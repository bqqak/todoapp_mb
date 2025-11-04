import './css.css'
import TaskWindow from "../TaskWindow/TaskWindow.jsx";
import {useState} from "react";
function Header() {
    const [show, setShow] = useState(false);
    const toggleShow = () => {
        setShow(!show)
    }
    return (
        <div className="bg-gray-200 w-[25%] min-h-screen">
            <div className='spin-container'>
                <p className='spin-text'>Dasa</p>
            </div>
            <button className='button shadow-xl shadow-gray-400' onClick={toggleShow}>Add Task</button>
            {show && <TaskWindow />}
        </div>
    )
}

export default Header