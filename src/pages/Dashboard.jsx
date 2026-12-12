
import Header from "../components/Header";
import OverviewCards from "../components/OverviewCards";
import QuickTasks from "../components/QuickTasks";
import HabitTracker from "../components/HabitTracker";

function Dashboard() {
  return (
    <main className="main-content">
      <Header />

      <section className="dashboard-content">
        <h2>Dashboard Overview</h2>
        <p>Your personal space for productivity and wellness.</p>

        <OverviewCards />
        <QuickTasks />
        <HabitTracker />
      </section>
    </main>
  );
}

export default Dashboard;
