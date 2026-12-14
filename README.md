# Flatora (MERN)

Accommodation marketplace: tenants find flats, hostels and rooms; brokers list them after admin verification.

## Structure
```text
backend/src
  index.js            start-up (DB, admin account, demo data, server + sockets)
  app.js              Express app and route mounting
  constants.js        roles, statuses, categories
  db/                 index.js (connection), seed.js (admin + Karachi demo data)
  models/             user, property, booking, viewing
  controller/         auth, user, property, booking, viewing, upload, admin
  router/             one router file per controller
  middlewares/        authentication (JWT, roles), multer, error handler
  utils/              ApiError, ApiResponse, asyncHandler, cloudinary, mailer, socket
frontend/src
  main.jsx, App.jsx, Layout.jsx
  app/store.js        Redux store
  features/           auth, marketplace, search, ui slices
  services/           api (fetch), socket, maps loader, matching engine
  hooks/              useAction
  components/         Field, PropertyCard, GoogleMap, ProtectedRoute
  Pages/              auth, tenant, broker, admin, shared
```

## Run
1. `cd backend && cp .env.example .env` (fill MongoDB, Cloudinary, SMTP, admin values), then `npm install && npm run dev`
2. `cd frontend && cp .env.example .env` (add `VITE_GOOGLE_MAPS_KEY`), then `npm install && npm run dev`
3. Open http://localhost:5173

Demo logins (password `Password123`): tenant@flatora.app, broker1@flatora.app. The admin account comes from `ADMIN_EMAIL` / `ADMIN_PASSWORD`.
Set `SEED_DEMO_DATA=false` in production.

## Deploy
Frontend: Vercel (`vercel.json` handles page refreshes); set `VITE_API_URL` to the backend URL.
Backend: any Node host (Render, Railway); set `CLIENT_URL` to the frontend URL.
# flatora-web
