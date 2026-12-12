
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Habits from "./pages/Habits";
import Mood from "./pages/Mood";
import Focus from "./pages/Focus";
import Statistics from "./pages/Statistics";
import Settings from "./pages/Settings";
import Help from "./pages/Help";
import Auth from "./pages/Auth";

import "./App.css";

// Main application
function AppContent() {
  const { token } = useAuth();

  // Show login page when user is not logged in
  if (!token) {
    return <Auth />;
  }

  // Show dashboard after login
  return (
    <div className="app-container">
      <Sidebar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/habits" element={<Habits />} />
        <Route path="/mood" element={<Mood />} />
        <Route path="/focus" element={<Focus />} />
        <Route path="/statistics" element={<Statistics />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/help" element={<Help />} />
        <Route path="/auth" element={<Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
