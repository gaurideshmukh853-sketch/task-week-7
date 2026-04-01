import React, { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        const storedTasks = JSON.parse(localStorage.getItem("tasks"));
        if (storedTasks) {
            setTasks(storedTasks);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (task) => {
        setTasks([...tasks, { id: Date.now(), text: task }]);
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter((task) => task.id !== id));
    };

    const editTask = (id, newText) => {
        setTasks(
            tasks.map((task) =>
                task.id === id ? {...task, text: newText } : task
            )
        );
    };

    return ( <
        div className = "container" >
        <
        h1 > React Task Manager < /h1> <
        TaskForm addTask = { addTask }
        /> <
        TaskList tasks = { tasks }
        deleteTask = { deleteTask }
        editTask = { editTask }
        /> <
        /div>
    );
}

export default App;