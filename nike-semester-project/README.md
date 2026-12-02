# Nike Sport — CSC 324 WAD Semester Project

Student e-commerce web application built from the supplied Nike Assignment 1. This is a learning project and is not affiliated with Nike, Inc.

## Included

- Existing assignment pages retained as a starting point and refreshed into a consistent responsive frontend.
- Product categories, product detail page, search-ready product API, cart, demo checkout, feedback, demo account page and admin product UI.
- Express server, MVC-style controllers/routes/models, MongoDB/Mongoose schemas, session authentication and password hashing.
- Seed script with realistic sample records: 5 users, 8 products, 5 orders and 5 feedback documents.
- Database design and sample MongoDB queries in `docs/DATABASE_DESIGN.md`.

## Run locally

1. Install Node.js 18+ and MongoDB Atlas account.
2. In this folder run `npm install`.
3. Copy `.env.example` to `.env`.
4. Replace `MONGODB_URI` with your Atlas connection string. Set a long random `SESSION_SECRET`.
5. Run `npm run seed` to create the sample collections/documents.
6. Run `npm run dev` and open `http://localhost:3000`.

The database must be reachable before the server starts. Never commit `.env` or real passwords to GitHub.

## Demo data credentials

After seeding, the demo admin is `admin@nikesport.test` with password `Admin12345`. This is for local classroom demonstration only. Change it immediately and do not deploy with this password.

## Important distinction: demo frontend vs server authentication

The public HTML pages demonstrate browser-side cart, feedback and admin interactions with localStorage. Those browser-only demo features are not secure and do not write to MongoDB. The `/api` routes are the real server-side implementation. To complete the final integration, connect the frontend forms/cart to these API routes, protect the admin UI with a server-side role check, and test the complete workflow. Do not treat localStorage authentication as real authentication.

## Main API routes

- `POST /api/auth/register` — create account (password hashed with bcrypt)
- `POST /api/auth/login` — start session
- `POST /api/auth/logout` — end session
- `GET /api/auth/me` — current session
- `GET /api/products?category=shoes&sort=price_asc&search=runner`
- `GET /api/products/:id`
- `POST /api/products` — admin only
- `PUT /api/products/:id` — admin only
- `DELETE /api/products/:id` — admin only
- `POST /api/orders` — signed-in user; body requires items and shippingAddress
- `GET /api/orders/mine` — signed-in user's orders
- `POST /api/feedback`
- `GET /api/feedback` — admin only
- `GET /health` — service/database status

## Suggested Git workflow

```bash
git init
git add .
git commit -m "Set up Nike Sport semester project"
git add .
git commit -m "Complete responsive frontend and product interactions"
git add .
git commit -m "Add MongoDB models and Express API"
```
