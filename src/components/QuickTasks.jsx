
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import API_URL from "../api";

function QuickTasks() {
  const { token } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const TASKS_URL = `${API_URL}/api/tasks`;

  // Fetch tasks from MongoDB
  useEffect(() => {
    async function fetchTasks() {
      try {
        const response = await fetch(TASKS_URL, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load tasks.");
        }

        setTasks(Array.isArray(data) ? data : data.tasks || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    if (token) {
      fetchTasks();
    }
  }, [token]);

  // Add a new task
  async function addTask() {
    if (!newTask.trim()) return;

    try {
      setError("");

      const response = await fetch(TASKS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          title: newTask.trim(),
          priority: "Medium"
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to add task.");
      }

      const createdTask = data.task || data;

      setTasks((previousTasks) => [createdTask, ...previousTasks]);
      setNewTask("");
    } catch (err) {
      setError(err.message);
    }
  }

  // Mark a task as completed or incomplete
  async function toggleTask(id, completed) {
    try {
      setError("");

      const response = await fetch(`${TASKS_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ completed: !completed })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update task.");
      }

      const updatedTask = data.task || data;

      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task._id === id ? updatedTask : task
        )
      );
    } catch (err) {
      setError(err.message);
    }
  }

  // Delete a task
  async function deleteTask(id) {
    try {
      setError("");

      const response = await fetch(`${TASKS_URL}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete task.");
      }

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task._id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="quick-tasks">
      <h2>My Quick Tasks</h2>
      <p>Stay organized, one task at a time.</p>

      <div className="task-input">
        <input
          type="text"
          placeholder="Enter a new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addTask();
          }}
        />

        <button onClick={addTask}>Add Task</button>
      </div>

      {error && <p className="task-error">{error}</p>}

      {loading ? (
        <p>Loading your tasks...</p>
      ) : (
        <div className="task-list">
          {tasks.length === 0 ? (
            <p>No tasks yet. Add your first task!</p>
          ) : (
            tasks.map((task) => (
              <div className="task-item" key={task._id}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() =>
                    toggleTask(task._id, task.completed)
                  }
                />

                <span className={task.completed ? "completed" : ""}>
                  {task.title}
                </span>

                <button
                  className="delete-button"
                  onClick={() => deleteTask(task._id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </section>
  );
}

export default QuickTasks;
