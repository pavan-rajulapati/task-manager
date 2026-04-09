import { useEffect, useState } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "./api";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./index.css";

function App() {
	const [tasks, setTasks] = useState([]);
	const [loading, setLoading] = useState(false);
	const [filter, setFilter] = useState("all");

	const fetchTasks = async () => {
		setLoading(true);
		const data = await getTasks();
		setTasks(data);
		setLoading(false);
	};

	useEffect(() => {
		fetchTasks();
	}, []);

	const handleCreate = async (task) => {
		await createTask(task);
		fetchTasks();
	};

	const handleToggle = async (task) => {
		await updateTask(task.id, { isCompleted: !task.isCompleted });
		fetchTasks();
	};

	const handleDelete = async (id) => {
		await deleteTask(id);
		fetchTasks();
	};

	const filteredTasks = tasks.filter((task) => {
		if (filter === "completed") return task.isCompleted;
		if (filter === "pending") return !task.isCompleted;
		return true;
	});

	return (
		<div className="container">
			<h1>Task Manager</h1>

			<TaskForm onCreate={handleCreate} />

			<div className="filter">
				<select value={filter} onChange={(e) => setFilter(e.target.value)}>
					<option value="all">All Tasks</option>
					<option value="completed">Completed</option>
					<option value="pending">Pending</option>
				</select>
			</div>

			{loading ? (
				<p>Loading...</p>
			) : (
				<TaskList
					tasks={filteredTasks}
					onToggle={handleToggle}
					onDelete={handleDelete}
				/>
			)}
		</div>
	);
}

export default App;