
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

function OverviewCards() {
  const { token } = useAuth();

  const [focusSeconds, setFocusSeconds] = useState(0);
  const [tasks, setTasks] = useState([]);
  const [habits, setHabits] = useState([]);
  const [mood, setMood] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch all dashboard data from MongoDB
  useEffect(() => {
    async function fetchDashboardData() {
      try {
        const [taskResponse, habitResponse, moodResponse, focusResponse] =
          await Promise.all([
            fetch("http://localhost:5000/api/tasks", {
              headers: { Authorization: `Bearer ${token}` }
            }),

            fetch("http://localhost:5000/api/habits", {
              headers: { Authorization: `Bearer ${token}` }
            }),

            fetch("http://localhost:5000/api/mood", {
              headers: { Authorization: `Bearer ${token}` }
            }),

            fetch("http://localhost:5000/api/focus", {
              headers: { Authorization: `Bearer ${token}` }
            })
          ]);

        if (
          !taskResponse.ok ||
          !habitResponse.ok ||
          !moodResponse.ok ||
          !focusResponse.ok
        ) {
          throw new Error("Unable to load dashboard data.");
        }

        const [taskData, habitData, moodData, focusData] =
          await Promise.all([
            taskResponse.json(),
            habitResponse.json(),
            moodResponse.json(),
            focusResponse.json()
          ]);

        setTasks(
          Array.isArray(taskData) ? taskData : taskData.tasks || []
        );

        setHabits(
          Array.isArray(habitData) ? habitData : habitData.habits || []
        );

        setMood(moodData?.mood || "");

        setFocusSeconds(
          Number(focusData?.totalFocusSeconds) || 0
        );

      } catch (error) {
        console.error("Dashboard loading error:", error);
      } finally {
        setLoading(false);
      }
    }

    if (token) {
      fetchDashboardData();

      // Refresh dashboard data every 5 seconds
      const interval = setInterval(fetchDashboardData, 5000);

      return () => clearInterval(interval);
    }
  }, [token]);

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const completedHabits = habits.filter(
    (habit) => habit.completed
  ).length;

  // Focus time calculation
  const focusHours = Math.floor(focusSeconds / 3600);
  const focusMinutes = Math.floor((focusSeconds % 3600) / 60);
  const remainingSeconds = focusSeconds % 60;

  // Mood emojis
  const moodEmojis = {
    Happy: "😊",
    Calm: "😌",
    Neutral: "😐",
    Sad: "😔",
    Stressed: "😫"
  };

  return (
    <section className="overview-grid">

      <div className="overview-card">
        <p>Today's Tasks</p>
        <h2>
          {loading ? "..." : `${completedTasks}/${tasks.length}`}
        </h2>
        <span>Tasks completed</span>
      </div>

      <div className="overview-card">
        <p>Habits Completed</p>
        <h2>
          {loading ? "..." : `${completedHabits}/${habits.length}`}
        </h2>
        <span>Daily habits</span>
      </div>

      <div className="overview-card">
        <p>Focus Time</p>
        <h2>
          {loading
            ? "..."
            : `${focusHours}h ${focusMinutes}m ${remainingSeconds}s`}
        </h2>
        <span>Total time focused</span>
      </div>

      <div className="overview-card">
        <p>Current Mood</p>
        <h2>{moodEmojis[mood] || "🙂"}</h2>
        <span>{mood || "Not selected"}</span>
      </div>

    </section>
  );
}

export default OverviewCards;
