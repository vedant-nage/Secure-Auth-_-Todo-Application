# 🔐 Secure Auth + Todo Application

## 📌 Overview
A full-stack authentication and task management application built using Node.js, Express.js, MongoDB, React, and JWT authentication.

---

# 🚀 Features

## Authentication & Security
- User Registration & Login
- JWT Authentication
- Access Token & Refresh Token
- HTTP-only Cookie based Refresh Token
- Secure Logout
- Password Hashing using bcrypt
- Protected Routes using Middleware
- Role-Based Access Control (RBAC)

---

## Task Management
- Create Task
- Fetch Tasks
- Update Task Status
- Delete Task
- Complete / Undo Tasks

---

## Frontend
- React + Vite
- Tailwind CSS UI
- Responsive Dashboard
- Login & Register Pages
- Interactive Task Cards

---

# 🛠️ Tech Stack

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- cookie-parser
- express-validator

## Frontend
- React
- Vite
- Axios
- React Router DOM
- Tailwind CSS

---

# 📁 Project Structure

```bash
backend/
│
├── controllers/
├── middleware/
├── models/
├── routes/
├── validators/
├── config/
├── .env
├── package.json
└── server.js

client/
│
├── src/
│   ├── api/
│   ├── pages/
│   ├── components/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
└── vite.config.js
```

---

# ⚙️ Setup Instructions

## Clone Repository

```bash
git clone https://github.com/your-username/secure-auth-todo-app.git
cd secure-auth-todo-app
```

---

# 🔧 Backend Setup

## Install Dependencies

```bash
cd backend
npm install
```

## Create `.env`

```env
PORT=5000
MONGO_URL=mongodb://127.0.0.1:27017/auth_db

ACCESS_TOKEN_SECRET=your_access_secret
REFRESH_TOKEN_SECRET=your_refresh_secret
```

## Run Backend

```bash
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

---

# 🎨 Frontend Setup

## Install Dependencies

```bash
cd client
npm install
```

## Run Frontend

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

# 📡 API Endpoints

## Authentication

| Method | Endpoint |
|---|---|
| POST | /api/v1/auth/register |
| POST | /api/v1/auth/login |
| POST | /api/v1/auth/refresh |
| POST | /api/v1/auth/logout |

---

## Tasks

| Method | Endpoint |
|---|---|
| POST | /api/v1/tasks |
| GET | /api/v1/tasks |
| PUT | /api/v1/tasks/:id |
| DELETE | /api/v1/tasks/:id |

---

## User

| Method | Endpoint |
|---|---|
| GET | /api/v1/user/profile |

---

# 🔐 Security Features

- JWT-based authentication
- Refresh token mechanism
- HTTP-only cookie storage
- Password hashing using bcrypt
- Role-Based Authorization
- Protected API routes

---

# 🧪 Testing

- APIs tested using Postman
- Postman Collection included

---

# 👨‍💻 Author

Vedant Nage

