
import { useAuth } from "../context/AuthContext";

function Header() {
  const { user } = useAuth();

  const name = user?.name || "there";

  const currentHour = new Date().getHours();

  let greeting;

  if (currentHour < 12) {
    greeting = "Good Morning";
  } else if (currentHour < 17) {
    greeting = "Good Afternoon";
  } else {
    greeting = "Good Evening";
  }

  return (
    <header className="header">
      <div>
        <h1>{greeting}, {name}!</h1>
        <p>Let's make today productive.</p>
      </div>

      <div className="profile">
        <span>Welcome back, {name}</span>

        <div className="avatar">
          {name.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
}

export default Header;
