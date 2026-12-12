
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import API_URL from "../api";

function HabitTracker() {
  const { token } = useAuth();

  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const HABITS_URL = `${API_URL}/api/habits`;

  // Fetch habits
  useEffect(() => {
    async function fetchHabits() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(HABITS_URL, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load habits.");
        }

        setHabits(
          Array.isArray(data) ? data : data.habits || []
        );
      } catch (err) {
        console.error("Habit fetching error:", err);
        setError(err.message || "Unable to load habits.");
      } finally {
        setLoading(false);
      }
    }

    if (token && API_URL) {
      fetchHabits();
    } else {
      setLoading(false);
      setError("Backend URL or login token is missing.");
    }
  }, [token]);

  // Toggle habit completion
  async function toggleHabit(id, completed) {
    try {
      setError("");

      const response = await fetch(`${HABITS_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          completed: !completed,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update habit.");
      }

      const updatedHabit = data.habit || data;

      setHabits((previousHabits) =>
        previousHabits.map((habit) =>
          habit._id === id ? updatedHabit : habit
        )
      );
    } catch (err) {
      console.error("Habit update error:", err);
      setError(err.message);
    }
  }

  // Calculate progress
  const completedCount = habits.filter(
    (habit) => habit.completed
  ).length;

  const progress =
    habits.length === 0
      ? 0
      : Math.round((completedCount / habits.length) * 100);

  return (
    <section className="habit-tracker">
      <h2>Daily Habit Tracker</h2>
      <p>Small habits create big changes.</p>

      {error && <p className="habit-error">{error}</p>}

      {loading ? (
        <p>Loading your habits...</p>
      ) : (
        <>
          <div className="habit-progress">
            <div className="progress-info">
              <span>Today's Progress</span>
              <strong>{progress}%</strong>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="habit-list">
            {habits.map((habit) => (
              <div className="habit-item" key={habit._id}>
                <span className={habit.completed ? "completed" : ""}>
                  {habit.name}
                </span>

                <input
                  type="checkbox"
                  checked={Boolean(habit.completed)}
                  onChange={() =>
                    toggleHabit(habit._id, habit.completed)
                  }
                />
              </div>
            ))}
          </div>

          <p className="habit-summary">
            {completedCount} of {habits.length} habits completed
          </p>
        </>
      )}
    </section>
  );
}

export default HabitTracker;
