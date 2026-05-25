# realtime-crm
Xây dựng backend cho hệ thống Realtime CRM / Customer Support bằng Node.js và TypeScript.

# Realtime CRM Backend

Realtime CRM / Customer Support Backend System built with TypeScript, Express.js, PostgreSQL, Prisma ORM, JWT Authentication and Socket.IO.

This project is developed based on the VietProDev Backend Challenge roadmap.

---

# 🚀 Tech Stack

## Core

* TypeScript
* Node.js 20+
* Express.js

## Database

* PostgreSQL 16
* Prisma ORM

## API Documentation

* Swagger / OpenAPI

## Authentication

* JWT Authentication

## Realtime

* Socket.IO

## Development Tools

* pnpm
* ESLint
* Prettier
* Pino Logger

---

# 📚 Challenge Roadmap

This project follows the VietProDev Backend Challenge roadmap:

* Challenge 0 — Project Setup
* Challenge 1 — Database Design
* Challenge 2 — Customer & User API
* Challenge 3 — Register, Login, JWT
* Challenge 4 — Conversation & Message API
* Challenge 5 — Realtime Chat WebSocket
* Challenge 6 — Assignment & Conversation Status
* Challenge 7 — Notification & Webhook Event
* Challenge 8 — File Upload Attachment
* Challenge 9 — Search, Filter, Pagination
* Challenge 10 — Queue & Background Job
* Challenge 11 — Role Basic & Security
* Challenge 12 — Docker & Final Documentation

---

# 📁 Project Structure

```bash
realtime-crm/
│
├── prisma/
│   ├── migrations/
│   └── schema.prisma
│
├── src/
│   │
│   ├── common/
│   │   └── utils/
│   │
│   ├── config/
│   │
│   ├── exceptions/
│   │
│   ├── generated/
│   │   └── prisma/
│   │
│   ├── libs/
│   │
│   ├── middlewares/
│   │
│   ├── modules/
│   │   └── health/
│   │       ├── controllers/
│   │       ├── routes/
│   │       ├── schemas/
│   │       └── services/
│   │
│   ├── routes/
│   │
│   ├── app.ts
│   └── server.ts
│
├── .env
├── .eslintrc.cjs
├── .prettierrc
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
└── README.md
```

---

# 🏗️ Architecture

The project follows clean backend architecture principles:

* Controller → Handle HTTP request/response
* Service → Handle business logic
* Prisma Layer → Handle database operations
* Middleware → Logging, Error handling, Security
* DTO / Schema → Request & Response validation

---

# ⚙️ Environment Variables

Create `.env` file in project root:

```env
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_NAME=crm_challenge
DB_USER=postgres
DB_PASSWORD=your_password

DATABASE_URL="postgresql://postgres:your_password@localhost:5432/crm_challenge"
```

---

# 🛠️ Installation

## 1. Clone repository

```bash
git clone <your_repository_url>
cd realtime-crm
```

---

## 2. Install dependencies

```bash
pnpm install
```

---

## 3. Generate Prisma Client

```bash
pnpm prisma generate
```

---

## 4. Run development server

```bash
pnpm dev
```

Server runs at:

```txt
http://localhost:3000
```

---

# 🗄️ Database Setup

## Create PostgreSQL Database

```sql
CREATE DATABASE crm_challenge;
```

---

## Prisma Generate

```bash
pnpm prisma generate
```

---

# 📄 Swagger Documentation

Swagger UI:

```txt
http://localhost:3000/api/docs
```

---

# ❤️ Health Check API

## Endpoint

```http
GET /api/health
```

## Example Response

```json
{
  "success": true,
  "message": "Health check success",
  "data": {
    "status": "OK",
    "timestamp": "2026-05-22T00:00:00.000Z",
    "uptime": 10.5
  },
  "errors": null
}
```

---

# 🔒 Security & Middlewares

Current middlewares:

* Helmet
* CORS
* Compression
* Global Error Handler
* Not Found Middleware
* Request Logger (Pino)

---

# 📋 Available Scripts

```bash
# Development
pnpm dev

# Production
pnpm build
pnpm start

# Prisma
pnpm prisma generate

# Lint
pnpm lint

# Fix lint issues
pnpm lint:fix

# Format code
pnpm format
```

---

# 🧹 Code Standards

Project conventions:

* snake_case naming convention
* Clean architecture
* No business logic inside controllers
* Standardized API response
* Centralized error handling
* Service-based architecture
* Modular folder structure

---

# 📌 API Response Format

## Success Response

```json
{
  "success": true,
  "message": "Success",
  "data": {},
  "errors": null
}
```

## Error Response

```json
{
  "success": false,
  "message": "Internal server error",
  "data": null,
  "errors": null
}
```

---

# 🔄 Git Workflow

Branch naming:

```bash
feat/challenge_00_project_setup
```

Commit naming:

```bash
feat(challenge_00): setup express typescript project
```

Rules:

* Do not push directly to main/develop
* Create feature branch for each challenge
* Create Pull Request into develop branch

---

# 📈 Current Progress

## Challenge 0 — Project Setup

Completed:

* Express.js + TypeScript setup
* PostgreSQL connection
* Prisma ORM setup
* Swagger/OpenAPI setup
* Health Check API
* Global Error Middleware
* Request Logger
* ESLint & Prettier setup

---

# 🔮 Upcoming Features

* JWT Authentication
* Role-based Authorization
* Realtime Chat with Socket.IO
* Conversation Management
* Notifications
* File Upload
* Queue & Background Jobs
* Docker Deployment

---

# 👨‍💻 Author

Developed for VietProDev Backend Challenge.

---

# 📄 License

MIT License
