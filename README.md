# ReadLoop

**ReadLoop** is a community reading and learning platform concept aligned with **UN Sustainable Development Goal 4: Quality Education**. It is intended to help readers discover books, organize personal reading activity, and participate in shared reading challenges.

> **Current status:** This repository contains the initial backend foundation. The React frontend and the complete book, reading-list, and community-challenge workflows are not yet implemented. The project is being developed incrementally; planned features below are not represented as completed functionality.

## Project goals

- Make it easier for learners to discover and organize reading material.
- Give readers a place to track their reading activity and progress.
- Encourage consistent reading through shared community challenges.
- Provide a foundation for librarian/admin catalogue management.

## Feature status

### Implemented in the repository (initial backend foundation)

- NestJS API bootstrap with a global `/api` route prefix.
- Health-check endpoint: `GET /api/health`.
- Learner registration and login endpoints.
- Password hashing with bcrypt.
- JWT-based authentication and protected current-user endpoint.
- Request validation using NestJS `ValidationPipe`.
- Prisma data models and an initial PostgreSQL SQL migration for users, books, reading-list items, reading challenges, and challenge participants.
- Initial authentication unit-test and HTTP e2e-test files (execution status is reported by the CI workflow; see [Testing](#testing)).

### Planned / not yet implemented

- React user interface and responsive layouts.
- Book catalogue browsing, search, and librarian/admin catalogue management.
- Personal reading-list management and reading progress updates.
- Community challenge creation/joining, progress tracking, and leaderboards.
- Book reviews and ratings.
- End-to-end integration of the frontend with the API.

## Technology stack

| Area | Technology |
|---|---|
| Frontend (planned) | React, Vite, TypeScript |
| Backend | NestJS, TypeScript |
| Database | PostgreSQL |
| ORM and migrations | Prisma |
| Authentication | JWT, Passport, bcrypt |
| Validation | class-validator, class-transformer, NestJS ValidationPipe |
| Unit and HTTP tests | Jest, ts-jest, Supertest |
| Version control | Git and GitHub |

## Repository structure

```text
Readloop/
├── api/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── auth/
│   │   ├── prisma/
│   │   └── health.controller.ts
│   ├── test/
│   ├── package.json
│   └── README.md
├── CONTRIBUTIONS.md
├── DEPLOYMENT.md
└── README.md
```

The `client/` directory is planned but is not yet present in the repository.

## Requirements

- Node.js 20 or later
- npm
- PostgreSQL (for running the API with its database-backed endpoints)

## Local setup

1. Clone the repository:

   ```bash
   git clone https://github.com/icardiowen254-sudo/Readloop.git
   cd Readloop/api
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create the environment file:

   ```bash
   cp .env.example .env
   ```

4. Set `DATABASE_URL` to your PostgreSQL connection string and set `JWT_SECRET` to a private random value of at least 32 characters. Do not commit the real `.env` file or share secrets publicly.

5. Generate the Prisma client and apply the committed migrations:

   ```bash
   npx prisma generate
   npx prisma migrate deploy
   ```

   For local schema development, use `npx prisma migrate dev` instead.

6. Start the API in development mode:

   ```bash
   npm run start:dev
   ```

The API listens on port `3000` by default. The global API prefix is `/api`.

For the detailed API setup and deployment instructions, see [api/README.md](api/README.md) and [DEPLOYMENT.md](DEPLOYMENT.md).

## API endpoints currently available

| Method | Endpoint | Purpose | Authentication |
|---|---|---|---|
| GET | `/api/health` | API health check | No |
| POST | `/api/auth/register` | Register a learner account | No |
| POST | `/api/auth/login` | Log in and receive a JWT | No |
| GET | `/api/auth/me` | Return the authenticated user's profile | Bearer JWT |

Registration assigns the `LEARNER` role on the server. Passwords are hashed before storage and password hashes are excluded from registration/login responses. JWTs are configured to expire after 24 hours.

## Testing

From the `api/` directory:

```bash
npm test -- --runInBand
npm run test:e2e -- --runInBand
npm run build
```

The unit tests cover authentication service behavior such as email normalization, password hashing, duplicate registration, invalid login, and excluding password hashes from responses. The HTTP e2e tests exercise the registration route and request validation using a test NestJS application and a mocked authentication service.

A GitHub Actions workflow runs the build, unit tests, and e2e tests on pushes and pull requests. **Do not treat tests as passing until the latest workflow run has completed successfully.** The workflow status is available under the repository's **Actions** tab.

## Deployment

Deployment instructions for a Render PostgreSQL database, API web service, environment variables, and the future static frontend are documented in [DEPLOYMENT.md](DEPLOYMENT.md). No live frontend or backend URL is published yet.

## Screenshots

Screenshots will be added after the frontend has been implemented. The current repository is backend-only and does not yet have application screens to capture.

## Individual contribution record

This is an individual project. The work recorded in the Git history and the contribution log is maintained in [CONTRIBUTIONS.md](CONTRIBUTIONS.md). AI assistance was used for development guidance and implementation support; the student remains responsible for reviewing, understanding, testing, and presenting the work.

## Repository

[https://github.com/icardiowen254-sudo/Readloop](https://github.com/icardiowen254-sudo/Readloop)
