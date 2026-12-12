# MindSpace – Productivity & Wellness Dashboard

MindSpace is a full-stack productivity and wellness web application designed to help users organize their daily tasks, build healthy habits, track their moods, and manage focus sessions in one place.

## Features

- **User Authentication:** Secure registration and login using JWT authentication and password hashing.
- **Dashboard:** View an overview of daily productivity and wellness activities.
- **Task Management:** Add, complete, and delete personal tasks.
- **Habit Tracker:** Track daily habits and monitor completion.
- **Mood Tracker:** Record your daily mood.
- **Focus Timer:** Use a 25-minute Pomodoro timer and track focus time.
- **Statistics:** Monitor productivity progress.
- **Profile Settings:** Update your display name.
- **Data Persistence:** Store user information and activity data in MongoDB.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- React Router
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Postman

## Project Structure

```text
mindspace/
│
├── public/
├── server/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── App.jsx
│   └── App.css
│
├── .gitignore
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/NafiaAbdulWahid2005/mindspace.git
```

### 2. Navigate to the Project

```bash
cd mindspace
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### 5. Start the Backend

```bash
npm run server
```

### 6. Start the Frontend

Open another terminal:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Database

MindSpace uses MongoDB to store user accounts, tasks, habits, mood records, and focus-session data.

## Author

**Nafia Abdul Wahid**

B.Tech – Information Technology

GitHub: [NafiaAbdulWahid2005](https://github.com/NafiaAbdulWahid2005)

---

*MindSpace – Organize your day. Build better habits. Take care of your mind.*
