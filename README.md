# User Management Frontend

Frontend application for the User Management System built using React.js and Tailwind CSS.

---

# Tech Stack

- React.js
- React Router DOM
- Tailwind CSS
- React Hook Form
- Vite

---

# Folder Structure

```bash
frontend/
│
├── public/
│
├── src/
│   │
│   ├── assets/
│   │
│   ├── components/
│   │   ├── AddUser.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Home.jsx
│   │   ├── RootLayout.jsx
│   │   ├── User.jsx
│   │   └── UserList.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .env
├── package.json
├── package-lock.json
└── vite.config.js
```

---

# Features

- Responsive UI
- Add user form
- User list page
- Navigation using React Router
- Form validation using React Hook Form
- Tailwind CSS modern design

---

# Pages

| Page | Description |
|------|-------------|
| Home | Landing page |
| Add User | Add new user |
| User List | Display all users |

---

# Frontend Working

## Add User
- User fills the form
- Frontend sends POST request to backend API
- User data stored in MongoDB

---

## View Users
- Frontend fetches users from backend
- Users displayed as cards

---

# Installation

## Move to frontend folder

```bash
cd frontend
```

## Install dependencies

```bash
npm install
```

---

# Run Frontend

```bash
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

# Dependencies

```bash
npm install react-router-dom react-hook-form
```

---

# Frontend Flow

```text
User Action
     ↓
React Component
     ↓
Fetch API Request
     ↓
Backend API
     ↓
Response Received
     ↓
UI Updates
```

