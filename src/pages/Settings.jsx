
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import API_URL from "../api";

function Settings() {
  const { token, user, setUser } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Fetch profile from MongoDB
  useEffect(() => {
    async function fetchProfile() {
      try {
        const response = await fetch(
          `${API_URL}/api/auth/profile`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load profile.");
        }

        setName(data.user.name);
        setEmail(data.user.email);

        if (setUser) {
          setUser(data.user);
          localStorage.setItem(
            "mindspaceUser",
            JSON.stringify(data.user)
          );
        }

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    if (token) {
      fetchProfile();
    }
  }, [token]);

  // Update profile
  async function handleSave() {
    setMessage("");
    setError("");

    if (!name.trim()) {
      setError("Please enter a valid name.");
      return;
    }

    try {
      setSaving(true);

      const response = await fetch(
        `${API_URL}/api/auth/profile`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ name })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed.");
      }

      setName(data.user.name);
      setUser(data.user);

      localStorage.setItem(
        "mindspaceUser",
        JSON.stringify(data.user)
      );

      setMessage("Profile updated successfully!");

    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="main-content">
      <section className="dashboard-content">
        <h2>Settings</h2>
        <p>Customize your MindSpace experience.</p>

        <div className="settings-card">
          <h3>Profile Settings</h3>

          {loading ? (
            <p>Loading profile...</p>
          ) : (
            <>
              <label>Display Name</label>

              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <label>Email Address</label>

              <input
                type="email"
                value={email}
                readOnly
              />

              <p className="settings-preview">
                {name
                  ? `Welcome, ${name}!`
                  : "Your name preview will appear here."}
              </p>

              <button
                className="save-settings-button"
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </>
          )}

          {message && (
            <p className="settings-success">{message}</p>
          )}

          {error && (
            <p className="settings-error">{error}</p>
          )}
        </div>
      </section>
    </main>
  );
}

export default Settings;
