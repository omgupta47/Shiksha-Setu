# Shiksha Setu

College demo with a static frontend in public, Express API and PostgreSQL 14+.
Use sample data only. Demo mode and progress use browser storage. Teacher self-registration is enabled. Review permissions and data isolation before using real student data.

## Vercel
1. Create a fresh PostgreSQL database. Run database/schema/001_initial.sql once in its SQL editor. Leave database/seed/seed.js for development only.
2. Import this folder as the project root with package.json at the top. Use Other, no build command, public as static output and npm ci as install command. Keep api and backend in the project.
3. Set DATABASE_URL to your provider's PostgreSQL connection string with SSL settings (prefer a pooled URL). Set JWT_SECRET to a private random value generated with openssl rand -hex 32. Never commit secrets.
4. Deploy. Visit /api/v1/health for API status. Register a test student, log out and sign in to check database access. Wrong passwords should show an error. Demo buttons work separately.

## Local
Use Node 22 and npm. From the extracted project directory run

    cp .env.example .env

Fill both empty values in .env, then run

    npm ci
    npm run migrate
    npm start

Open http://localhost:5000. Skip migration if you already applied the schema.
