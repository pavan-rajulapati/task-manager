export default function TaskItem({ task, onToggle, onDelete }) {
    return (
        <div className={`task ${task.isCompleted ? "done" : ""}`}>
            <div className="title">
                <h3>{task.title}</h3>
            </div>

            <div className="actions">
                <button onClick={() => onToggle(task)}>
                    {task.isCompleted ? "Undo" : "Done"}
                </button>
                <button onClick={() => onDelete(task.id)}>Delete</button>
            </div>
        </div>
    );
}