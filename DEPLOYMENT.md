# Deployment Guide

Deployment target: Render (API service, PostgreSQL database, and static frontend).

## 1. PostgreSQL database
1. In the Render Dashboard, choose **New → PostgreSQL**.
2. Name it `readloop-db`.
3. Choose a region and a plan. The Free plan is suitable for a short capstone demo, but it has limits: free databases expire after 30 days and do not include backups.
4. Copy the database's **Internal Database URL** for services running in the same Render region. Use the External Database URL only for a client connecting from outside Render.
5. Keep the URL private; do not commit it to Git.

## 2. API service
1. Choose **New → Web Service** and connect this repository.
2. Set the root directory to `api`.
3. Build command: `npm install && npx prisma generate && npm run build`.
4. Start command: `npx prisma migrate deploy && npm run start:prod`.
5. Add environment variables:
   - `DATABASE_URL`: the PostgreSQL connection URL
   - `JWT_SECRET`: a unique random secret of at least 32 characters
   - `CLIENT_ORIGIN`: the deployed frontend URL
   - `NODE_ENV`: `production`
6. After deployment, check `/api/health`.

The initial SQL migration is committed under `api/prisma/migrations`. The start command applies committed migrations before starting the API.

## 3. Frontend
Create a Render Static Site from this repository after the React client is implemented. Set the root directory to `client`, then configure the Vite build command and publish directory.

## Security
Never commit real environment variables, database URLs, or production secrets. Free Render Postgres is intended for testing and demos, not long-term production storage.
