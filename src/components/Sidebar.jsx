
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Sidebar() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <aside className="sidebar">
      <h2 className="logo">MindSpace.</h2>

      <nav>
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/tasks">My Tasks</NavLink>
        <NavLink to="/habits">Habit Tracker</NavLink>
        <NavLink to="/mood">Mood Tracker</NavLink>
        <NavLink to="/focus">Focus Timer</NavLink>
        <NavLink to="/statistics">Statistics</NavLink>
      </nav>

      <div className="sidebar-bottom">
        <NavLink to="/settings">Settings</NavLink>
        <NavLink to="/help">Help & Support</NavLink>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
