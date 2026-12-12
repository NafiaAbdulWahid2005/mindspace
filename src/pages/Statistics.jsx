
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

function Statistics() {
  const { token } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [habits, setHabits] = useState([]);
  const [focusSeconds, setFocusSeconds] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    async function fetchStatistics() {
      try {
        const responses = await Promise.all([
          fetch("http://localhost:5000/api/tasks", {
            headers: { Authorization: `Bearer ${token}` }
          }),
          fetch("http://localhost:5000/api/habits", {
            headers: { Authorization: `Bearer ${token}` }
          }),
          fetch("http://localhost:5000/api/focus", {
            headers: { Authorization: `Bearer ${token}` }
          })
        ]);

        if (responses.some((response) => !response.ok)) {
          throw new Error("Unable to fetch statistics.");
        }

        const [taskData, habitData, focusData] = await Promise.all(
          responses.map((response) => response.json())
        );

        if (!isActive) return;

        setTasks(
          Array.isArray(taskData) ? taskData : taskData.tasks || []
        );

        setHabits(
          Array.isArray(habitData) ? habitData : habitData.habits || []
        );

        setFocusSeconds(
          Number(focusData?.totalFocusSeconds) || 0
        );

        setError("");
      } catch (err) {
        if (isActive) {
          setError(err.message);
        }
      } finally {
        if (isActive) setLoading(false);
      }
    }

    if (token) {
      fetchStatistics();

      const interval = setInterval(fetchStatistics, 5000);

      return () => {
        isActive = false;
        clearInterval(interval);
      };
    }

    return () => {
      isActive = false;
    };
  }, [token]);

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const completedHabits = habits.filter(
    (habit) => habit.completed
  ).length;

  const habitPercentage =
    habits.length === 0
      ? 0
      : Math.round((completedHabits / habits.length) * 100);

  const focusHours = Math.floor(focusSeconds / 3600);
  const focusMinutes = Math.floor((focusSeconds % 3600) / 60);
  const remainingSeconds = focusSeconds % 60;

  return (
    <main className="main-content">
      <section className="dashboard-content">
        <h2>Statistics</h2>
        <p>Track your progress and celebrate your growth.</p>

        {error && <p className="settings-error">{error}</p>}

        <div className="statistics-grid">
          <div className="stat-card">
            <h3>Tasks Completed</h3>
            <h2>{loading ? "..." : completedTasks}</h2>
            <p>Tasks completed so far</p>
          </div>

          <div className="stat-card">
            <h3>Habit Success</h3>
            <h2>{loading ? "..." : `${habitPercentage}%`}</h2>
            <p>
              {loading
                ? "Loading habits..."
                : `${completedHabits} of ${habits.length} habits completed`}
            </p>
          </div>

          <div className="stat-card">
            <h3>Focus Time</h3>
            <h2>
              {loading
                ? "..."
                : `${focusHours}h ${focusMinutes}m ${remainingSeconds}s`}
            </h2>
            <p>Total time spent focusing</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Statistics;
