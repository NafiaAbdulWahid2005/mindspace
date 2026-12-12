
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import API_URL from "../api";

function Mood() {
  const { token } = useAuth();

  const [selectedMood, setSelectedMood] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const MOOD_URL = `${API_URL}/api/mood`;

  const moods = [
    { emoji: "😊", name: "Happy" },
    { emoji: "😌", name: "Calm" },
    { emoji: "😐", name: "Neutral" },
    { emoji: "😔", name: "Sad" },
    { emoji: "😫", name: "Stressed" }
  ];

  // Load today's mood from MongoDB
  useEffect(() => {
    async function fetchMood() {
      try {
        const response = await fetch(MOOD_URL, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load mood.");
        }

        setSelectedMood(data?.mood || "");
      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoading(false);
      }
    }

    if (token) {
      fetchMood();
    }
  }, [token]);

  // Save selected mood to MongoDB
  async function saveMood(mood) {
    try {
      setSaving(true);
      setMessage("");

      const response = await fetch(MOOD_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ mood })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save mood.");
      }

      setSelectedMood(mood);
      setMessage("Your mood has been saved successfully!");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="main-content">
      <section className="dashboard-content mood-page">
        <h2>Mood Tracker</h2>
        <p>Take a moment to understand how you're feeling today.</p>

        <div className="mood-card">
          <h3>How are you feeling today?</h3>

          {loading ? (
            <p>Loading your mood...</p>
          ) : (
            <div className="mood-options">
              {moods.map((mood) => (
                <button
                  key={mood.name}
                  disabled={saving}
                  className={
                    selectedMood === mood.name ? "selected-mood" : ""
                  }
                  onClick={() => saveMood(mood.name)}
                >
                  <span>{mood.emoji}</span>
                  <p>{mood.name}</p>
                </button>
              ))}
            </div>
          )}

          {selectedMood && (
            <p className="mood-message">
              Today's mood: {selectedMood}
            </p>
          )}

          {message && (
            <p className="mood-message">{message}</p>
          )}
        </div>
      </section>
    </main>
  );
}

export default Mood;
