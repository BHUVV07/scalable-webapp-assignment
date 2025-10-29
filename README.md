# Scalable Web App Assignment (Next.js + Express + MongoDB)



- **Frontend:** Next.js + TailwindCSS
- **Backend:** Node.js/Express + MongoDB + JWT + bcrypt
- **Features:** Auth (signup/login/logout), protected dashboard, profile view/update, Task CRUD, search/filter

## Quick Start

### 1) Backend
```bash
cd backend
cp .env.example .env
# edit .env if needed (MongoDB URI, JWT secret)
npm install
npm run dev   # starts on http://localhost:4000
```
Test health:
```bash
curl http://localhost:4000/api/health
```

### 2) Frontend
```bash
cd ../frontend
cp .env.local.example .env.local
npm install
npm run dev   # starts on http://localhost:3000
```

Open http://localhost:3000

### Login flow
1. Create an account on **/signup**.
2. Login on **/**.
3. You’ll be redirected to **/dashboard** (protected route).
4. Use the dashboard to create/search/update/delete tasks.

### API Overview
- `POST /api/auth/signup` — name, email, password
- `POST /api/auth/login` — email, password → returns JWT
- `GET /api/profile` — get current user (requires Bearer token)
- `PUT /api/profile` — update name
- `GET /api/tasks?q=<query>&status=<todo|in-progress|done>`
- `POST /api/tasks` — { title, description?, status? }
- `PUT /api/tasks/:id` — update any of { title, description, status }
- `DELETE /api/tasks/:id`

Import **backend/postman_collection.json** into Postman. Put your JWT in the `token` variable for authorized requests.

## Security Notes
- Passwords hashed with **bcrypt**.
- **JWT** auth with expiry (7d). Middleware validates token.
- Server + client validation via **express-validator** and simple client checks.
- CORS enabled for local dev.

## Scalability Notes (How to productionize)
- **Frontend**: Split by features, add React Query/RTK Query for caching, dynamic imports, Sentry for error tracking, route-level guards via middleware.
- **Backend**: Layered architecture (controllers/services/repos), request logging & metrics, rate limiting, input schemas with Zod/Yup, centralized error codes, validation per route.
- **Auth**: Refresh tokens + rotation, short-lived access tokens, store tokens in **httpOnly** cookies.
- **DB**: Add proper indexes (e.g., `userId` on tasks already indexed), use connection pool, schema validation.
- **Ops**: Dockerize, CI/CD, staging envs, environment‑based config, health and readiness probes.
- **Testing**: Jest + Supertest for API, Playwright/Cypress for E2E.
- **Docs**: Add OpenAPI/Swagger for self‑documented APIs.

## Folder Structure
```
/backend
  server.js
  src/
    app.js, config.js, db.js
    middleware/auth.js
    models/User.js, Task.js
    routes/auth.js, profile.js, tasks.js
/frontend
  src/pages: index.js, signup.js, dashboard.js
  src/components: Navbar.jsx, TaskForm.jsx, TaskList.jsx
  src/utils/api.js
  src/styles/globals.css
```


