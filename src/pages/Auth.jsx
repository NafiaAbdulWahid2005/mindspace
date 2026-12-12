
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Auth() {
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isRegister) {
        await register(name, email, password);
      } else {
        await login(email, password);
      }

      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={styles.page}>
      <section style={styles.card}>
        <div style={styles.logo}>✦ MindSpace</div>

        <h1 style={styles.heading}>
          {isRegister ? "Create your account" : "Welcome back"}
        </h1>

        <p style={styles.subtitle}>
          {isRegister
            ? "Start your journey towards a balanced life."
            : "Your personal space for productivity and wellness."}
        </p>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <input
              style={styles.input}
              type="text"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <input
            style={styles.input}
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Password (minimum 8 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            required
          />

          {error && (
            <p style={styles.error}>{error}</p>
          )}

          <button
            type="submit"
            style={styles.button}
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : isRegister
                ? "Create Account"
                : "Login"}
          </button>
        </form>

        <p style={styles.switchText}>
          {isRegister
            ? "Already have an account?"
            : "Don't have an account?"}

          <button
            type="button"
            style={styles.switchButton}
            onClick={() => {
              setIsRegister(!isRegister);
              setError("");
            }}
          >
            {isRegister ? "Login" : "Register"}
          </button>
        </p>
      </section>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#101014",
    padding: "20px",
    boxSizing: "border-box"
  },
  card: {
    width: "100%",
    maxWidth: "420px",
    padding: "38px",
    background: "#1b1b23",
    border: "1px solid #30303c",
    borderRadius: "18px",
    boxSizing: "border-box"
  },
  logo: {
    color: "#a78bfa",
    fontSize: "22px",
    fontWeight: "bold",
    marginBottom: "30px"
  },
  heading: {
    color: "#ffffff",
    fontSize: "27px",
    marginBottom: "10px"
  },
  subtitle: {
    color: "#a1a1aa",
    fontSize: "14px",
    lineHeight: "1.6",
    marginBottom: "28px"
  },
  input: {
    width: "100%",
    padding: "14px",
    marginBottom: "16px",
    borderRadius: "9px",
    border: "1px solid #383844",
    background: "#252530",
    color: "#ffffff",
    fontSize: "14px",
    boxSizing: "border-box",
    outline: "none"
  },
  button: {
    width: "100%",
    padding: "14px",
    marginTop: "8px",
    border: "none",
    borderRadius: "9px",
    background: "#8b5cf6",
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: "bold",
    cursor: "pointer"
  },
  error: {
    color: "#f87171",
    fontSize: "13px",
    marginBottom: "12px"
  },
  switchText: {
    color: "#a1a1aa",
    textAlign: "center",
    fontSize: "14px",
    marginTop: "25px"
  },
  switchButton: {
    background: "none",
    border: "none",
    color: "#a78bfa",
    cursor: "pointer",
    fontWeight: "bold",
    marginLeft: "6px"
  }
};

export default Auth;
