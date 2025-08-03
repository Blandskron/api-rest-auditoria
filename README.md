# API RESTful Auditoría – Módulo 7

This project simulates a RESTful API designed for educational purposes, specifically for conducting ethical audits using Postman and Burp Suite. It implements JWT-based authentication, role-based access control, and a lightweight SQLite database with Prisma ORM. The API also includes full Swagger and ReDoc documentation.

## 🔍 Objective

To provide a controlled environment for security analysis on:

- Authentication using JWT
- Authorization and role enforcement
- Access control to protected resources
- Token manipulation and replay attacks
- Validation of admin-only actions

## 🚀 Features

- ✅ JWT-based login
- ✅ Role-based user access (`user`, `admin`)
- ✅ Endpoints to retrieve user info and manage roles
- ✅ Swagger UI and ReDoc documentation
- ✅ Fully typed with TypeScript
- ✅ SQLite via Prisma ORM
- ✅ Docker support (Dockerfile + Compose)

## 📚 API Endpoints

| Method | Endpoint            | Description                           | Auth        |
|--------|---------------------|---------------------------------------|-------------|
| POST   | `/api/auth/login`   | Login and receive JWT                 | Public      |
| GET    | `/api/users/me`     | Get profile of current user           | Authenticated |
| GET    | `/api/users`        | List all users                        | Admin only  |
| PUT    | `/api/users/:id/role` | Change user role                    | Admin only  |

## 📘 Documentation

- Swagger UI: [http://localhost:3000/api-docs](http://localhost:3000/api-docs)
- ReDoc: [http://localhost:3000/docs](http://localhost:3000/docs)

## 🧰 Tech Stack

- **Node.js** + **Express**
- **TypeScript**
- **JWT (jsonwebtoken)**
- **Prisma** + **SQLite**
- **Swagger UI** / **ReDoc**
- **Docker** / **Docker Compose**

## 👨‍💻 Project Structure

```

src/
├── controllers/        # Route handlers
├── middlewares/        # Auth and role checks
├── routes/             # Express routers
├── services/           # Business logic and DB access
├── prisma/             # Prisma seed logic
├── app.ts              # Express app setup
├── server.ts           # App bootstrap

```

## 📦 Deployment

This API is fully Dockerized and can be built and deployed via Docker Hub or local containers.
See [setup-commands.md](./setup-commands.md) for full setup instructions.

## 🧪 Use Cases

- Testing with **Postman** for endpoint functionality
- Intercepting JWT traffic with **Burp Suite**
- Tampering JWT payloads and testing access control
- Exploring authorization failures and misconfigurations

## 🛡️ Security Considerations (intentionally omitted)

> Note: Passwords are stored in plain text and no encryption/salting is used — this is intentional to allow manipulation and auditing during the lab.
