# Setup Commands – API RESTful Auditoría

This document provides all terminal commands needed to install, configure, seed, and run the project.

---

## ✅ Requirements

- Node.js (v18+)
- Docker + Docker Compose
- Git

---

## 🔧 Local Development Setup

```bash
# Clone repository
git clone <repo-url>
cd api-rest-auditoria

# Install dependencies
npm install

# Initialize Prisma
npx prisma generate

# Create SQLite DB and apply schema
npx prisma migrate dev --name init

# Seed test users (admin/user roles)
npm run seed

# Compile TypeScript
npx tsc

# Start the server
node dist/server.js
````

---

## 🐳 Dockerized Setup (build + run)

```bash
# Build and run with Docker Compose
docker-compose up --build
```

Optional: run seed manually inside container:

```bash
docker exec -it auditoria-api npx ts-node src/prisma/seed.ts
```

---

## 🚀 Build and Push to Docker Hub

```bash
# Make build script executable
chmod +x build-and-push.sh

# Run it (replace IMAGE_NAME inside the script if needed)
./build-and-push.sh
```

---

## 🔍 Test API

### Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}
```

Use the returned token to call:

* `GET /api/users/me`
* `GET /api/users` (admin only)
* `PUT /api/users/1/role` (admin only)

Add header:

```
Authorization: Bearer <token>
```

---

## 📚 Documentation

* Swagger UI: [http://localhost:3000/api-docs](http://localhost:3000/api-docs)
* ReDoc: [http://localhost:3000/docs](http://localhost:3000/docs)

