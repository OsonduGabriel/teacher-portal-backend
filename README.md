# Teachers Portal - Backend

Node.js, Express, PostgreSQL, Sequelize.

## Setup
1. Create a PostgreSQL database, e.g. `createdb teachers_portal`
2. `cp .env.example .env` and fill in DATABASE_URL, JWT_SECRET and the admin details
3. `npm install`
4. `npm run seed`   (creates tables, the 5 sections and the first admin)
5. `npm run dev`    (or `npm start` in production)

API runs on http://localhost:5000

## How access works
- A teacher signs up -> account is "pending".
- The admin logs in, opens the Admin page, approves the teacher and ticks which
  subject groups that teacher may see.
- Section links live in the database and can be edited in the Admin page.

## Endpoints
POST /api/auth/signup | POST /api/auth/login | GET /api/auth/me
GET  /api/sections
GET  /api/admin/users | PATCH /api/admin/users/:id | DELETE /api/admin/users/:id
PUT  /api/admin/sections/:id
