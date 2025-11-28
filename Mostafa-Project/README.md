# Room & Hall Booking System (Frontend scaffold)

This repository contains a Vite + React frontend scaffold for a Room and Hall Booking System. It includes basic pages, routing, and a centralized API service with clear placeholders so you can plug in a backend later.

## 1. Purpose

The purpose of this project is to develop a web-based Room and Hall Booking System that allows users to view, book, and pay for available rooms and halls. The system also provides an admin (manager) dashboard to manage rooms, halls, and users efficiently.

## 1.1 Scope

The system serves two types of users:

- Manager/Admin:

  - Add, update, and delete rooms and halls.
  - View booking reports and user information.

- User (Customer):
  - View available rooms/halls.
  - Book and pay for rooms/halls.
  - Manage their bookings.

Authentication and authorization are integrated to ensure data security and role-based access control.

## 2. System Overview

### 2.1 System Users

- Manager (Admin):

  - Manage rooms and halls.
  - Manage bookings.
  - Manage users (optional).

- User (Customer):
  - View rooms/halls.
  - Book rooms/halls.
  - Make online payments.
  - View booking history.

### 2.2 Authentication & Authorization

Authentication:

- Implemented using email/password login (JWT or session-based).

Authorization:

- Role-based:
  - Admin → full access.
  - User → restricted to viewing and booking.

## 3. Functional Requirements

### 3.1 Admin Functionalities

| Function          | Description                                                                       |
| ----------------- | --------------------------------------------------------------------------------- |
| Login             | Admin logs in using credentials.                                                  |
| Add Room/Hall     | Create new room or hall with details (name, price, capacity, description, image). |
| Edit Room/Hall    | Update details of existing room or hall.                                          |
| Delete Room/Hall  | Remove a room or hall from the system.                                            |
| View All Bookings | See list of all bookings and users.                                               |
| Manage Users      | (Optional) View and deactivate users if needed.                                   |

### 3.2 User Functionalities

| Function         | Description                                   |
| ---------------- | --------------------------------------------- |
| Register         | Create a new user account.                    |
| Login            | Authenticate and access user dashboard.       |
| View Rooms/Halls | Browse list of available rooms and halls.     |
| Book Room/Hall   | Select room/hall, choose date/time, and book. |
| Payment          | Make payment (online or manual).              |
| View My Bookings | Check current and past bookings.              |
| Cancel Booking   | Cancel a booking (if allowed by policy).      |

## 4. Non-Functional Requirements

| Requirement  | Description                                                                 |
| ------------ | --------------------------------------------------------------------------- |
| Performance  | The system should handle up to 100 concurrent users.                        |
| Security     | Passwords are hashed (e.g., bcrypt). Access controlled via JWT or sessions. |
| Scalability  | Designed to support adding new features easily.                             |
| Usability    | Intuitive and responsive user interface.                                    |
| Availability | System uptime should be ≥ 99%.                                              |

## Additional notes and small additions included

- Frontend scaffold includes: routing (`react-router-dom`), a centralized API service (`src/api.js`), basic pages and components, and a `ProtectedRoute` helper to gate admin routes.
- The API service contains clear TODOs and the exact placeholder comment you requested. Fill `BASE_URL` and endpoints when the backend is ready.
- Demo fallback data is used in several components so the UI is usable before a backend is available.

## API placeholders / integration

- `src/api.js` contains an axios instance and helper wrappers (e.g. `listRooms`, `getRoom`, `createBooking`, `login`, `register`). Replace endpoints and wire authentication/roles as needed.

- Please leave the following placeholder for backend comments or integration notes:

## How to run (frontend)

1. Install dependencies:

```powershell
npm install
```

2. Start dev server:

```powershell
npm run dev
```

3. Open http://localhost:5173 (or the port Vite shows).

## Next steps (recommended)

- Implement backend REST API or GraphQL server with endpoints matching `src/api.js`.
- Implement secure auth (JWT refresh tokens, secure cookie strategy) and role assignment.
- Add admin UI for creating/editing rooms and full booking management.
- Integrate a payments provider (Stripe/PayPal) and wire payment flow.

If you want, I can also scaffold the backend (Express + Prisma / Node + simple SQLite) and wire the API endpoints referenced in `src/api.js`.

## Static mode

This workspace is currently configured to run in "static mode" using an in-memory mock API. That means:

- All API calls are served from `src/api.js` (in-memory) and no network requests are made.
- The UI is usable without a backend; demo/fallback data is provided.

When you're ready to switch to a real backend API, the steps are:

1. Replace `src/api.js` implementations with network calls (fetch/axios) or create a new `src/api.http.js` and wire it in.
2. If using Vite, expose a runtime base URL via `import.meta.env.VITE_API_URL` (set in `.env`).

- Example `.env`: `VITE_API_URL=https://api.example.com`

3. Update auth flows to use real tokens and secure storage (HTTP-only cookies or refresh tokens).

## Connecting to your local backend

This project can call a real backend running locally at `https://localhost:7188`.

- The development setup uses two options:
  1. Vite proxy: frontend calls `/api/*` and Vite forwards requests to your backend. `vite.config.js` is already configured to proxy `/api` to `https://localhost:7188`.
  2. Direct URL: set `VITE_API_URL` in a `.env` file to point to the backend (e.g. `VITE_API_URL=https://localhost:7188`). The client will prefer this value and call it directly.

Notes when using `https://localhost:7188`:

- If your backend uses a self-signed certificate, set `secure: false` in the proxy (already set) and accept/trust the certificate in your browser or use HTTP for local testing.
- Ensure your backend allows CORS (if calling the backend directly without proxy).
- After changing `.env` or `vite.config.js`, restart the dev server: `npm run dev`.

Quick steps to connect to your backend now:

1. Ensure your backend is running at `https://localhost:7188`.
2. Start the frontend dev server:

```powershell
npm install
npm run dev
```

3. The frontend calls `/api/*` by default; Vite will proxy these calls to `https://localhost:7188`.

If you prefer direct calls to the backend without proxy, create a file `.env` at project root containing:

```
VITE_API_URL=https://localhost:7188
```

Then restart the dev server. If you see certificate errors, either trust the dev certificate in the browser or run the backend over plain HTTP in development.

If you'd like, I can convert `src/api.js` to a network-backed implementation and scaffold a minimal Node/Express backend that implements the same endpoints.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript and enable type-aware lint rules. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
