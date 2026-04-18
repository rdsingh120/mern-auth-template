# MERN Auth Template

A reusable MERN authentication starter template built with **MongoDB, Express, React, Node.js**, **JWT HTTP-only cookies**, **Zustand**, and **React Router**.

This project is meant to be a clean base for future apps that need:

- User registration and login
- Secure logout
- Session restore on refresh
- Protected routes
- Public-only routes
- Role-based access control (e.g., admin-only pages)

---

## Features

### Backend
- Register
- Login
- Logout
- Get current user (`getMe`)
- JWT authentication with **HTTP-only cookies**
- `protect` middleware
- `authorize` middleware for role-based access

### Frontend
- Zustand auth store
- App startup auth check
- Protected routes
- Public-only routes
- Role-based route guard
- Login and Register pages
- Admin-only page support

---

## Tech Stack

### Backend
- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- bcryptjs
- cookie-parser
- cors

### Frontend
- React
- React Router
- Zustand
- Axios
- Tailwind CSS

---

## Project Structure

```bash
mern_auth-template/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/
│   └── server.js
│
├── frontend/
│   └── src/
│       ├── api/
│       ├── components/
│       ├── pages/
│       ├── routes/
│       ├── store/
│       ├── App.jsx
│       └── main.jsx
│
└── README.md
```

---

## Authentication Flow

### Register
- User submits registration form
- Backend creates user
- JWT is created and stored in an HTTP-only cookie
- User data is returned to the client
- Zustand updates auth state

### Login
- User submits login form
- Backend validates credentials
- JWT is stored in an HTTP-only cookie
- User data is returned
- Zustand updates auth state

### Refresh / App Reload
- App runs `checkAuth()` on startup
- Frontend calls `GET /api/auth/me`
- Backend reads cookie and validates token
  - If valid, user session is restored

### Logout
- Backend clears the auth cookie
- Frontend clears auth state
- Protected routes redirect user to login

### Route Protection

| Type | Routes |
|------|--------|
| Public-only (unauthenticated only) | `/login`, `/register` |
| Protected (authenticated only) | `/`, `/dashboard` |
| Role-based (authenticated + role) | `/admin` |

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login a user |
| POST | `/api/auth/logout` | Logout a user |
| GET | `/api/auth/me` | Get current authenticated user |

---

## Environment Variables

Create a `.env` file in the `backend/` directory:

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (e.g., `3000`) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | JWT secret key |
| `NODE_ENV` | Environment mode (e.g., `development`) |
| `CLIENT_URL` | Frontend URL (e.g., `http://localhost:5173`) |

---

## Frontend Configuration

Axios base URL:

```js
baseURL: "http://localhost:3000/api"
```

---

## Installation

1. Clone the repository:
```bash
   https://github.com/rdsingh120/mern-auth-template.git
```

2. Navigate into the project directory:
```bash
   cd mern_auth-template
```

3. Install dependencies:
```bash
   cd backend && npm install
   cd ../frontend && npm install
```

---

## Running the Project

1. Start the backend:
```bash
   cd backend && npm run dev
```

2. Start the frontend:
```bash
   cd frontend && npm run dev
```

---

## Important Notes

- This template uses **HTTP-only cookies** — tokens are not stored in `localStorage`.
- Frontend requests must include `withCredentials: true`.
- Backend CORS must allow credentials and the correct origin.
- A `401` response from `/api/auth/me` indicates no logged-in user.

---

## About

This template is a reusable authentication starter for MERN projects, suitable for dashboards, management systems, SaaS apps, and more.

### Potential Future Upgrades
- Forgot/reset password
- Email verification
- Refresh tokens
- Profile update
- Notifications
- Shared layout/navbar
- User/admin modules

Everything is open-source for learning and reuse.
