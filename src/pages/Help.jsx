
function Help() {
  return (
    <main className="main-content">
      <section className="dashboard-content">
        <h2>Help & Support</h2>
        <p>Everything you need to get the best out of MindSpace.</p>

        <div className="help-card">
          <h3>Getting Started</h3>

          <div className="faq-item">
            <h4>How do I get started with MindSpace?</h4>
            <p>
              Create an account or log in to access your personal
              dashboard. You can then manage tasks, build habits,
              track your mood and monitor your focus sessions.
            </p>
          </div>

          <h3>Frequently Asked Questions</h3>

          <div className="faq-item">
            <h4>What is MindSpace?</h4>
            <p>
              MindSpace is a personal productivity and wellness
              application that helps you organize tasks, build
              healthy habits, track moods and manage focus time.
            </p>
          </div>

          <div className="faq-item">
            <h4>How do I manage my tasks?</h4>
            <p>
              Visit My Tasks to add new tasks, mark them as
              completed or delete tasks you no longer need.
            </p>
          </div>

          <div className="faq-item">
            <h4>Can I track my daily habits?</h4>
            <p>
              Yes! Visit Habit Tracker and mark your daily habits
              as completed. Your progress is saved automatically.
            </p>
          </div>

          <div className="faq-item">
            <h4>How does the Focus Timer work?</h4>
            <p>
              MindSpace uses a 25-minute Pomodoro session to help
              you concentrate. Your remaining time and accumulated
              focus time are saved.
            </p>
          </div>

          <div className="faq-item">
            <h4>How can I record my mood?</h4>
            <p>
              Open Mood Tracker, select how you feel and save
              your mood for the day.
            </p>
          </div>

          <div className="faq-item">
            <h4>Will my data be saved after logging out?</h4>
            <p>
              Yes! Your tasks, habits, mood entries and focus
              information are stored in MongoDB and associated
              with your account. You can access your saved data
              again after logging back in.
            </p>
          </div>

          <div className="faq-item">
            <h4>Can I change my profile name?</h4>
            <p>
              Yes. Visit Settings, update your display name and
              click Save Changes. Your updated name will appear
              across your MindSpace dashboard.
            </p>
          </div>

          <h3>Troubleshooting</h3>

          <div className="faq-item">
            <h4>What should I do if my data doesn't load?</h4>
            <p>
              Check your internet connection and refresh the page.
              If the problem continues, try logging out and
              logging back in.
            </p>
          </div>

          <div className="faq-item">
            <h4>What if I cannot log in?</h4>
            <p>
              Check that your email address and password are
              correct. If the problem persists, try again later.
            </p>
          </div>

          <div className="faq-item">
            <h4>Does MindSpace save my information securely?</h4>
            <p>
              MindSpace uses account-based authentication,
              password hashing and protected API routes to help
              protect your information.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Help;
