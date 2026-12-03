# ReadLoop API

## Requirements
- Node.js 20+
- PostgreSQL

## Setup
```bash
cd api
npm install
cp .env.example .env
# Set DATABASE_URL and a random JWT_SECRET of at least 32 characters
npx prisma generate
npx prisma migrate dev --name init
npm run start:dev
```

## Endpoints
- `GET /api/health` — API health check
- `POST /api/auth/register` — create a learner account
- `POST /api/auth/login` — authenticate and receive a JWT
- `GET /api/auth/me` — protected current-user endpoint (Bearer token)

Registration always assigns the LEARNER role on the server. Passwords are hashed with bcrypt and password hashes are never included in API responses. JWTs expire after 24 hours.

## Tests
Run `npm test`. Authentication service unit tests use mocked database and token dependencies. HTTP e2e coverage still needs to be added and run against a configured test environment.
