
import HabitTracker from "../components/HabitTracker";

function Habits() {
  return (
    <main className="main-content">
      <section className="dashboard-content">
        <h2>Habit Tracker</h2>
        <p>Build consistency through small daily actions.</p>

        <HabitTracker />
      </section>
    </main>
  );
}

export default Habits;
