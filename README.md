# MERN Authentication System

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) authentication application with user registration, login, JWT authentication, and protected routes.

## Features

- User Registration
- User Login
- Password Hashing using bcryptjs
- JWT Authentication
- Protected Profile Route
- MongoDB Database Integration
- React Frontend
- Express Backend API
- Responsive UI

## Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- dotenv
- cors

## Project Structure

```
project-root/
│
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Register.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Profile.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│
├── server/
│   ├── controller/
│   │   └── authController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── .env
│   └── server.js
│
└── README.md
```

## Installation

### Clone Repository

```bash
git clone https://github.com/your-username/mern-auth-project.git
```

```bash
cd mern-auth-project
```

## Backend Setup

Navigate to server folder:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create `.env` file:

```env
JWT_SECRET=mysecretkey123
```

Start backend server:

```bash
npm run dev
```

or

```bash
nodemon server.js
```

Server runs on:

```text
http://localhost:5000
```

## Frontend Setup

Navigate to client folder:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start React application:

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## API Endpoints

### Register User

```http
POST /api/auth/register
```

Request Body:

```json
{
  "name": "Kishore",
  "email": "kishore@example.com",
  "password": "123456"
}
```

### Login User

```http
POST /api/auth/login
```

Request Body:

```json
{
  "email": "kishore@example.com",
  "password": "123456"
}
```

Response:

```json
{
  "token": "jwt_token_here"
}
```

### Get Profile

```http
GET /api/auth/profile
```

Headers:

```http
Authorization: jwt_token_here
```

## Authentication Flow

1. User registers.
2. User logs in.
3. Server validates credentials.
4. JWT token is generated.
5. Token is stored in localStorage.
6. Protected routes verify token.
7. Authorized users can access profile data.

## Future Improvements

- Forgot Password
- Email Verification
- User Profile Update
- Profile Image Upload
- Role-Based Authentication
- Admin Dashboard
- Dark Mode UI
- Refresh Tokens

## Author

Kishore K

## License

This project is licensed under the MIT License.
