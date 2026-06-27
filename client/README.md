# 📋 Task Tracker - MERN Stack

A full-stack Task Tracker application built using the MERN Stack. The project allows users to manage daily tasks with secure authentication and complete CRUD functionality.

---

## 🚀 Features

- User Registration & Login (JWT Authentication)
- Create Tasks
- View All Tasks
- Update Existing Tasks
- Delete Tasks
- Task Status Management
  - Pending
  - In Progress
  - Completed
- REST API Architecture
- MongoDB Database Integration

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

---

## 📂 Project Structure

```
TaskTracker-MERN
│
├── client
│   ├── src
│   ├── public
│   └── package.json
│
├── server
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── .env
│   └── server.js
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone <repository-url>
```

### Backend Setup

```bash
cd server
npm install
npm run dev
```

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

---

## 🔗 API Endpoints

### Authentication

- POST `/api/auth/register`
- POST `/api/auth/login`

### Tasks

- GET `/api/tasks`
- POST `/api/tasks`
- GET `/api/tasks/:id`
- PUT `/api/tasks/:id`
- DELETE `/api/tasks/:id`

---

## 📸 Screenshots

- Login Page
- Dashboard
- Task List
- Add Task

(Add screenshots after deployment.)

---

## 🌟 Future Improvements

- Search Tasks
- Filter by Status
- Due Dates
- Dark Mode
- User Profile
- Responsive UI

---

## 👨‍💻 Author

**Himanshu Mishra**

GitHub: https://github.com/himanshumishra383

LinkedIn: https://www.linkedin.com/in/himanshu-mishra-54b03325b

---

## 📄 License

This project is created for learning and portfolio purposes.