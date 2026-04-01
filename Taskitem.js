import React, { useState } from "react";

function TaskItem({ task, deleteTask, editTask }) {
    const [editing, setEditing] = useState(false);
    const [text, setText] = useState(task.text);

    const handleEdit = () => {
        editTask(task.id, text);
        setEditing(false);
    };

    return ( <
        li > {
            editing ? ( <
                >
                <
                input value = { text }
                onChange = {
                    (e) => setText(e.target.value) }
                /> <
                button onClick = { handleEdit } > Save < /button> <
                />
            ) : ( <
                >
                <
                span > { task.text } < /span> <
                button onClick = {
                    () => setEditing(true) } > Edit < /button> <
                button onClick = {
                    () => deleteTask(task.id) } > Delete < /button> <
                />
            )
        } <
        /li>
    );
}

export default TaskItem;