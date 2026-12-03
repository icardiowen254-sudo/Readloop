# Deployment Guide

Deployment target: Render (API service, PostgreSQL database, and static frontend).

## API
1. Create a PostgreSQL database.
2. Create a web service connected to this repository.
3. Set the root directory to `api`.
4. Build command: `npm install && npx prisma generate && npm run build`.
5. Start command: `npx prisma migrate deploy && npm run start:prod`.
6. Configure `DATABASE_URL`, `JWT_SECRET`, `CLIENT_ORIGIN`, and `PORT`.

## Frontend
Create a Render Static Site with root directory `client`. Configure the build command and publish directory after the frontend scaffold is added.

Never commit real environment variables or production secrets.
