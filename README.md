# Transactions API

A REST API for personal finance management built with Fastify, Prisma, PostgreSQL, Zod, and TypeScript. It supports user authentication and creates, lists, updates, summarizes, and removes transactions owned by the authenticated user.

## Tech stack

- Node.js 22
- Fastify 5
- TypeScript
- Prisma 7
- PostgreSQL
- Zod
- JWT
- bcrypt
- Vitest and Supertest
- Swagger UI
- React, TypeScript, and Vite in the frontend

## Project structure

```text
.
├── prisma/
│   ├── migrations/            # Database migrations
│   └── schema.prisma          # User and Transaction models
├── src/
│   ├── @types/                # Shared TypeScript interfaces
│   ├── config/                # Prisma and JWT configuration
│   ├── env/                   # Environment variable validation
│   ├── generated/prisma/      # Generated Prisma client
│   ├── middlewares/           # Authentication middleware
│   ├── modules/
│   │   ├── auth/              # Auth controller, service, repository, and schemas
│   │   └── transactions/      # Transaction controller, service, repository, and schemas
│   ├── routes/                # Fastify route registration
│   ├── utils/                 # Application errors and auth helpers
│   ├── app.ts                 # Fastify plugins and route setup
│   └── server.ts              # HTTP server startup
├── test/
│   ├── auth.test.ts
│   └── transactions.test.ts
├── frontend/
│   ├── public/
│   └── src/
├── build/                     # Compiled application output
├── Dockerfile
├── docker-compose.yml
├── docker-entrypoint.sh
├── package.json
├── prisma.config.ts
└── vitest.config.ts
```

## Requirements

- Node.js 22 or newer
- npm
- PostgreSQL
- Docker and Docker Compose for containerized execution

## Configuration

Create a `.env` file in the project root:

```env
NODE_ENV=development
DATABASE_URL=postgresql://transactions_user:transactions_password@localhost:5436/transactions_api
PORT=3000
CORS_ORIGIN=http://localhost:5173,http://127.0.0.1:5173
JWT_SECRET=replace-with-a-secret-of-at-least-32-characters
JWT_REFRESH_SECRET=replace-with-a-different-secret-of-at-least-32-characters
```

For tests, environment variables can be loaded from `.env.test`.

## Local setup

```bash
npm install
npx prisma generate
npx prisma migrate dev
npm run dev
```

The default application URL is `http://localhost:3000` when `PORT=3000`. The API also provides Swagger UI at `http://localhost:3000/docs`.

## Docker setup

```bash
export JWT_SECRET="replace-with-a-secret-of-at-least-32-characters"
export JWT_REFRESH_SECRET="replace-with-a-different-secret-of-at-least-32-characters"
docker compose up --build
```

Docker Compose starts PostgreSQL on host port `5436` and the API on host port `3000`. Set `PORT=3000` in the API service environment if changing the compose configuration; the application's validated `PORT` value defaults to `3000`.

The API container entrypoint runs `prisma migrate deploy` before starting the server.

## API overview

Base URLs:

- API: `http://localhost:3000`
- Swagger UI: `http://localhost:3000/docs`

Protected endpoints require an access token:

```http
Authorization: Bearer <accessToken>
```

## Endpoints

### Health

| Method | Endpoint | Authentication | Description |
| --- | --- | --- | --- |
| GET | `/` | No | Returns API status and process uptime |

Example response:

```json
{
  "status": "ok",
  "uptime": 12.34
}
```

### Authentication

| Method | Endpoint | Authentication | Description |
| --- | --- | --- | --- |
| POST | `/auth/register` | No | Registers a user |
| POST | `/auth/login` | No | Authenticates a user and returns access and refresh tokens |
| POST | `/auth/refresh` | No | Rotates access and refresh tokens |
| POST | `/auth/logout` | Bearer access token | Clears the user's stored refresh token |

#### POST `/auth/register`

Request body:

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "secure-password"
}
```

Constraints:

- `name`: string, at least 2 characters
- `email`: valid email address
- `password`: string, at least 6 characters

Success response: `201`

```json
{
  "id": "b3e4f1f2-9e35-4eb2-a1c7-8b1d5f6c2a90",
  "name": "Jane Doe",
  "email": "jane@example.com",
  "createdAt": "2026-11-28T20:17:26.649Z",
  "updatedAt": "2026-11-28T20:17:26.649Z"
}
```

#### POST `/auth/login`

Request body:

```json
{
  "email": "jane@example.com",
  "password": "secure-password"
}
```

Success response: `200`

```json
{
  "accessToken": "<jwt access token>",
  "refreshToken": "<jwt refresh token>"
}
```

#### POST `/auth/refresh`

Request body:

```json
{
  "refreshToken": "<jwt refresh token>"
}
```

Success response: `200`

```json
{
  "accessToken": "<jwt access token>",
  "refreshToken": "<jwt refresh token>"
}
```

#### POST `/auth/logout`

No request body is required.

Success response: `204`

### Transactions

All transaction endpoints require a valid bearer access token.

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/transactions/create` | Creates a transaction |
| GET | `/transactions/list` | Lists all transactions for the authenticated user |
| GET | `/transactions/summary` | Returns income, expense, and balance totals |
| GET | `/transactions/:id` | Gets one owned transaction |
| PUT | `/transactions/update/:id` | Updates one owned transaction |
| DELETE | `/transactions/remove/:id` | Deletes one owned transaction |

#### POST `/transactions/create`

Request body:

```json
{
  "title": "Monthly salary",
  "amount": 3000,
  "type": "INCOME"
}
```

`amount` must be positive. `type` must be `INCOME` or `EXPENSE`.

Success response: `201`

```json
{
  "id": "09cbf6a4-e7dd-46a8-b92e-1e6eaf9cfb31",
  "title": "Monthly salary",
  "amount": 3000,
  "type": "INCOME",
  "userId": "b3e4f1f2-9e35-4eb2-a1c7-8b1d5f6c2a90",
  "createdAt": "2026-11-28T20:17:26.649Z"
}
```

#### GET `/transactions/list`

Success response: `200`

```json
[
  {
    "id": "09cbf6a4-e7dd-46a8-b92e-1e6eaf9cfb31",
    "title": "Monthly salary",
    "amount": 3000,
    "type": "INCOME",
    "userId": "b3e4f1f2-9e35-4eb2-a1c7-8b1d5f6c2a90",
    "createdAt": "2026-11-28T20:17:26.649Z"
  }
]
```

#### GET `/transactions/summary`

Success response: `200`

```json
{
  "income": 3000,
  "expense": 1500,
  "balance": 1500
}
```

#### GET `/transactions/:id`

The `id` path parameter identifies the transaction.

Success response: `200`

```json
{
  "id": "09cbf6a4-e7dd-46a8-b92e-1e6eaf9cfb31",
  "title": "Monthly salary",
  "amount": 3000,
  "type": "INCOME",
  "userId": "b3e4f1f2-9e35-4eb2-a1c7-8b1d5f6c2a90",
  "createdAt": "2026-11-28T20:17:26.649Z"
}
```

#### PUT `/transactions/update/:id`

At least one field must be provided:

```json
{
  "title": "Updated salary",
  "amount": 3200,
  "type": "INCOME"
}
```

Success response: `200`

```json
{
  "id": "09cbf6a4-e7dd-46a8-b92e-1e6eaf9cfb31",
  "title": "Updated salary",
  "amount": 3200,
  "type": "INCOME",
  "userId": "b3e4f1f2-9e35-4eb2-a1c7-8b1d5f6c2a90",
  "createdAt": "2026-11-28T20:17:26.649Z",
  "updatedAt": "2026-11-28T21:00:00.000Z"
}
```

#### DELETE `/transactions/remove/:id`

Success response: `204`

## Status codes

| Code | Meaning |
| --- | --- |
| 200 | Request completed successfully |
| 201 | Resource created |
| 204 | Request completed without a response body |
| 400 | Invalid request body or no update fields |
| 401 | Invalid credentials or refresh token |
| 403 | Missing or invalid bearer access token |
| 404 | User-owned transaction not found |
| 409 | Email already registered |
| 500 | Unexpected server error |

## Database

The Prisma schema defines two main models:

- `User`: id, name, email, password hash, refresh token, timestamps
- `Transaction`: id, title, amount, type, user id, timestamps

Transaction type values:

- `INCOME`
- `EXPENSE`

Deleting a user cascades to that user's transactions.

## Testing

Run the test suite:

```bash
npm test
```

Run it in one pass:

```bash
npm test -- --run
```

The tests use in-memory repositories for authentication and transaction behavior.

## Build

```bash
npx prisma generate
npm run build
```

The compiled server is written to `build/server.js`.
