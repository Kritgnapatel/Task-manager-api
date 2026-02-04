import { useEffect, useState } from "react";
import { FiLogOut } from "react-icons/fi";
import {
  fetchTasks,
  createTask,
  updateTaskStatus,
  deleteTask,
} from "../services/taskService";

export default function Dashboard() {
 const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
  fetchTasks().then(data => {
    console.log("FETCHED TASKS:", data);
    setTasks(Array.isArray(data) ? data : []);
  });
}, []);



  const addTask = async (e) => {
  e.preventDefault();

  const response = await createTask(title, description);

  const newTask = response.task; // 👈 THIS WAS MISSING

  if (newTask) {
    setTasks(prev => [newTask, ...prev]);
  }

  setTitle("");
  setDescription("");
};


  const move = async (id, status) => {
    const updated = await updateTaskStatus(id, status);
    setTasks(tasks.map(t => t._id === id ? updated : t));
  };

  const Column = ({ label, status, pillClass }) => (
  <div className="column">
    <div className="flex justify-between items-center mb-6">
      <h3 className="section-title">{label}</h3>
      <span className={`status-pill ${pillClass}`}>
        {
          tasks.filter(t => (t.status || "Todo") === status).length
        }
      </span>
    </div>

    <div className="space-y-5">
      {tasks
        .filter(t => (t.status || "Todo") === status)
        .map(task => (
          <div key={task._id} className="task-card">
            <h4 className="font-bold text-slate-900 text-lg">
              {task.title}
            </h4>

            {task.description && (
              <p className="text-sm text-slate-600 mt-2">
                {task.description}
              </p>
            )}

            <div className="flex gap-2 mt-5 flex-wrap">
              {["Todo", "In Progress", "Done"].map(s =>
                s !== status && (
                  <button
                    key={s}
                    onClick={() => move(task._id, s)}
                    className="btn-secondary"
                  >
                    {s}
                  </button>
                )
              )}

              <button
                onClick={() => deleteTask(task._id)}
                className="text-xs text-red-500 ml-auto"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* HEADER */}
      <header className="app-header flex justify-between items-center px-12 py-6 border-b">
        <h1 className="text-2xl font-extrabold">
          Task<span className="text-indigo-600">Flow</span>
        </h1>

        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-xl border hover:bg-slate-100"
        >
          <FiLogOut />
          Logout
        </button>
      </header>

      {/* MAIN */}
      <main className="app-container">
        <h2 className="page-title mb-14">
          Task Board
        </h2>

        {/* CREATE */}
        <form
          onSubmit={addTask}
          className="glass max-w-xl mb-20"
        >
          <h3 className="section-title mb-4">
            Create New Task
          </h3>

          <input
            className="input mb-3"
            placeholder="Task title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
          />

          <textarea
            className="input mb-4"
            placeholder="Description (optional)"
            value={description}
            onChange={e => setDescription(e.target.value)}
          />

          <button className="btn-primary">
            Add Task
          </button>
        </form>

        {/* BOARD */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <Column label="Todo" status="Todo" pillClass="todo" />
          <Column label="In Progress" status="In Progress" pillClass="progress" />
          <Column label="Done" status="Done" pillClass="done" />
        </div>
      </main>
    </div>
  );
}
