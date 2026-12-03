# ReadLoop API

## Requirements
- Node.js 20+
- PostgreSQL

## Setup
```bash
npm install
cp .env.example .env
# Set DATABASE_URL and JWT_SECRET in .env
npx prisma generate
npx prisma migrate dev --name init
npm run start:dev
```

## Current endpoint
- `GET /api/health` — API health check

Authentication, catalogue, reading-list and challenge endpoints are planned and will be documented here as they are implemented.

## Tests
Run `npm test` after the test suite is configured.
