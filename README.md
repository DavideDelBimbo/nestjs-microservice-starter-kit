# NestJS Microservice Starter Kit

A production-ready starter kit for building microservices with **NestJS**, **TypeScript**, and **TypeORM**.
It provides a clean modular architecture, automatic API documentation, environment-based configuration, testing setup, and Docker deployment support.

---

## 🚀 Tech Stack

- **NestJS 11** — modular and scalable Node.js framework
- **TypeScript** — strict typing enabled
- **TypeORM** — SQLite (development/test) and PostgreSQL (production)
- **Swagger / OpenAPI** — auto-generated API documentation
- **Docker** — multi-stage image and Docker Compose setup
- **Jest + Supertest** — unit and end-to-end testing
- **@nestjs/config** — environment configuration via `.env` files
- **@nestjs/terminus** — health check endpoint
- **class-validator + class-transformer** — request validation with `ValidationPipe`

---

## ⚡ Getting Started

### Prerequisites

| Tool       | Version |
| ---------- | ------- |
| Node.js    | >= 25.x |
| npm        | >= 11.x |
| NestJS CLI | >= 11.x |
| Docker     | >= 29.x |
| Git        | >= 2.x  |

### Setup

```bash
git clone https://github.com/DavideDelBimbo/nestjs-microservice-starter-kit.git
cd nestjs-microservice-starter-kit

npm install
npm run start:dev
```

The application starts on the port defined in `.env` (default: `3000`).

---

## 🌍 Environment Configuration

Configuration is handled through **@nestjs/config** using environment-specific files located in `config/`.

| File                      | Purpose     |
| ------------------------- | ----------- |
| `config/.env.development` | Development |
| `config/.env.production`  | Production  |

The `NODE_ENV` variable is set via `cross-env`.

---

## 📚 API Documentation

Interactive API documentation is generated with **Swagger**.

- URL: `http://localhost:<PORT>/swagger-ui.html`
  (default: `http://localhost:3000/swagger-ui.html`)
- Enable/disable via:

```
SWAGGER_ENABLED=true | false
```

Swagger is typically enabled in development and disabled in production environments.

---

## 🗄️ Database

The application supports multiple database backends through TypeORM.

- **Development / Test** — SQLite (file-based or in-memory)
- **Production** — PostgreSQL managed via Docker Compose

Switch database type using:

```
DB_TYPE=sqlite | postgres
```

Entities are automatically synchronized in development, while production environments should rely on migrations or SQL schema management.

---

## 🧪 Testing

### Unit Tests

Run isolated tests for services and controllers using mocks.

```bash
npm run test
```

### End-to-End Tests

Execute integration tests against a real NestJS instance backed by an in-memory SQLite database.

```bash
npm run test:e2e
```

---

## 🐳 Docker

The repository includes a multi-stage Dockerfile and a Docker Compose configuration running the application together with PostgreSQL.

```bash
docker compose up --build
```

---

## ❤️ Health Check

A health endpoint is exposed via `@nestjs/terminus`:

```
GET /health
```

Docker Compose uses this endpoint to verify container readiness.

---

## 📜 License

This project is released under the [Apache License](https://github.com/DavideDelBimbo/nestjs-microservice-starter-kit/blob/master/LICENSE).
