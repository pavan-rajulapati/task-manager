import { useState } from "react";

export default function TaskForm({ onCreate }) {
    const [title, setTitle] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) return;

        onCreate({ title });

        setTitle("");
    };

    return (
        <form onSubmit={handleSubmit} className="form">
            <input
                placeholder="Task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <button>Add</button>
        </form>
    );
}