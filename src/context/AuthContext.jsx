
import {
  createContext,
  useContext,
  useState,
  useEffect
} from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(
    () => localStorage.getItem("mindspaceToken")
  );

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("mindspaceUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Fetch latest user profile from MongoDB
  useEffect(() => {
    async function fetchUserProfile() {
      try {
        const response = await fetch(
          "http://localhost:5000/api/auth/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        if (response.status === 401) {
          logout();
          return;
        }

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to fetch profile.");
        }

        setUser(data.user);

        localStorage.setItem(
          "mindspaceUser",
          JSON.stringify(data.user)
        );

      } catch (error) {
        console.error("Profile loading error:", error);
      }
    }

    if (token) {
      fetchUserProfile();
    }
  }, [token]);

  // Login
  async function login(email, password) {
    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Login failed.");
    }

    localStorage.setItem("mindspaceToken", data.token);
    localStorage.setItem("mindspaceUser", JSON.stringify(data.user));

    setToken(data.token);
    setUser(data.user);

    return data;
  }

  // Register
  async function register(name, email, password) {
    const response = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Registration failed.");
    }

    localStorage.setItem("mindspaceToken", data.token);
    localStorage.setItem("mindspaceUser", JSON.stringify(data.user));

    setToken(data.token);
    setUser(data.user);

    return data;
  }

  // Logout
  function logout() {
    localStorage.removeItem("mindspaceToken");
    localStorage.removeItem("mindspaceUser");

    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{ token, user, setUser, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
