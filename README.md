# Role Based Admin Dashboard (Next.js + Express + MongoDB)

## Prereqs

- Node 18+
- MongoDB running locally

# server

cd apps/server
cp ../../.env.example .env
npm i
npm run seed
npm run dev

# client

cd ../client
cp ../../.env.example .env.local
npm i
npm run dev

# URLs

API: http://localhost:4000
Client: http://localhost:3000

## Demo accounts

admin@example.com / admin123
editor@example.com / editor123
viewer@example.com / viewer123

## API surface

POST /auth/register (dev/demo)
POST /auth/login
POST /auth/logout
GET /auth/me

GET /users (ADMIN)
PATCH /users/:id/role (ADMIN)
DELETE /users/:id (ADMIN)

GET /content/posts (VIEWER+)
POST /content/posts (EDITOR+)
PATCH /content/posts/:id (EDITOR+)
DELETE /content/posts/:id (EDITOR+)

GET /logs (ADMIN)

## Notes

- JWT stored in HttpOnly cookie.
- Change JWT_SECRET in production.
