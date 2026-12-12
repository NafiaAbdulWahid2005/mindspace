
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import API_URL from "../api";

function Focus() {
  const { token } = useAuth();

  const [secondsLeft, setSecondsLeft] = useState(1500);
  const [isRunning, setIsRunning] = useState(false);
  const [totalFocusSeconds, setTotalFocusSeconds] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const FOCUS_URL = `${API_URL}/api/focus`;

  // Load saved focus data from MongoDB
  useEffect(() => {
    async function fetchFocusData() {
      try {
        const response = await fetch(FOCUS_URL, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load focus data.");
        }

        setSecondsLeft(data.secondsLeft);
        setTotalFocusSeconds(data.totalFocusSeconds);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    if (token) {
      fetchFocusData();
    }
  }, [token]);

  // Countdown logic
  useEffect(() => {
    if (!isRunning || loading) return;

    const interval = setInterval(() => {
      setSecondsLeft((previous) => Math.max(previous - 1, 0));
      setTotalFocusSeconds((previous) => previous + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, loading]);

  // Stop timer when countdown reaches zero
  useEffect(() => {
    if (secondsLeft === 0) {
      setIsRunning(false);
    }
  }, [secondsLeft]);

  // Save focus data to MongoDB
  useEffect(() => {
    if (loading || !token) return;

    // Keep LocalStorage updated for the existing dashboard
    localStorage.setItem("mindspaceSecondsLeft", secondsLeft);
    localStorage.setItem("mindspaceFocusTime", totalFocusSeconds);

    // Save when paused/reset, and every 5 seconds while running
    if (isRunning && secondsLeft % 5 !== 0) return;

    async function saveFocusData() {
      try {
        const response = await fetch(FOCUS_URL, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            totalFocusSeconds,
            secondsLeft
          })
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to save focus data.");
        }

        setError("");
      } catch (err) {
        setError(err.message);
      }
    }

    saveFocusData();
  }, [secondsLeft, totalFocusSeconds, isRunning, loading, token]);

  // Reset timer
  function resetTimer() {
    setIsRunning(false);
    setSecondsLeft(1500);
  }

  // Convert seconds into minutes and seconds
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  if (loading) {
    return (
      <main className="main-content">
        <section className="dashboard-content">
          <h2>Focus Timer</h2>
          <p>Loading your focus data...</p>
        </section>
      </main>
    );
  }

  return (
    <main className="main-content">
      <section className="dashboard-content">
        <h2>Focus Timer</h2>
        <p>Stay focused. One task at a time.</p>

        <div className="focus-card">
          <h3>Pomodoro Session</h3>

          <div className="timer-display">
            {minutes}:{seconds}
          </div>

          <div className="timer-buttons">
            <button onClick={() => setIsRunning(!isRunning)}>
              {isRunning ? "Pause" : "Start"}
            </button>

            <button onClick={resetTimer}>
              Reset
            </button>
          </div>

          <p className="focus-summary">
            Total Focus Time: {Math.floor(totalFocusSeconds / 3600)}h{" "}
            {Math.floor((totalFocusSeconds % 3600) / 60)}m{" "}
            {totalFocusSeconds % 60}s
          </p>

          {error && <p className="focus-error">{error}</p>}
        </div>
      </section>
    </main>
  );
}

export default Focus;
