# Habit Tracker PWA

## Project Overview
Habit Tracker is a Progressive Web App (PWA) built to help users seamlessly track their daily habits and maintain streaks. The application provides an intuitive mobile-first interface to sign up, log in, create habits, edit habits, delete habits, and mark daily completions. Designed as a Stage 3 application, it prioritizes technical discipline, deterministic behavior, and robustness through comprehensive unit, integration, and end-to-end testing.

## Setup Instructions
1. Clone the repository to your local machine.
2. Ensure you have Node.js (v18+) installed.
3. Install the dependencies using npm:
   ```bash
   npm install
   ```
4. Make sure Playwright browsers are installed for end-to-end testing:
   ```bash
   npx playwright install
   ```

## Run Instructions
To start the local development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

To create an optimized production build:
```bash
npm run build
npm start
```

## Test Instructions
The project contains an exhaustive test suite using Vitest (for unit and integration tests) and Playwright (for end-to-end tests).

- **Run all tests** (Unit, Integration, and E2E sequentially):
  ```bash
  npm run test
  ```
- **Run Unit tests with coverage**:
  ```bash
  npm run test:unit
  ```
- **Run Integration tests**:
  ```bash
  npm run test:integration
  ```
- **Run End-to-End tests**:
  ```bash
  npm run test:e2e
  ```

## Local Persistence Structure
To ensure deterministic behavior without relying on an external backend, the application strictly uses `localStorage`. It manages three primary keys:

- `habit-tracker-users`: A JSON array storing user records. Each user has an `id`, `email`, `password`, and `createdAt` timestamp.
- `habit-tracker-session`: Stores the active authenticated session. It contains the `userId` and `email` of the currently logged-in user. If no user is logged in, this is `null` or removed.
- `habit-tracker-habits`: A JSON array of all habits created by all users. Each habit contains its `id`, owner `userId`, `name`, `description`, `frequency` (defaulting to 'daily'), `createdAt`, and a `completions` array of YYYY-MM-DD date strings tracking the habit's successful days.

## PWA Support Implementation
The application behaves as a basic installable PWA. This support was implemented by including the following components:
1. **Manifest File (`public/manifest.json`)**: Contains essential app metadata including the `name`, `short_name`, `start_url`, `display` mode, `background_color`, `theme_color`, and paths to the `192x192` and `512x512` app icons.
2. **Service Worker (`public/sw.js`)**: A client-registered service worker that intercepts network requests to cache the initial App Shell. This enables the application to boot correctly even without an internet connection, fulfilling the offline rendering requirement without a hard crash.
3. **Registration (`ServiceWorkerRegistration` Component)**: Registers the service worker globally on the client side upon load.

## Trade-offs and Limitations
- **Local Storage Limitations**: Data is solely bound to the user's local browser instance. Because there is no external database, users cannot sync their habits across multiple devices or browsers. Furthermore, clearing browser site data will permanently delete all users, sessions, and habits.
- **Security**: Authentication relies solely on locally stored plaintext passwords and simulated sessions. This is intentional for the determinism of this stage, but in a real-world scenario, authentication should be handled securely via an encrypted backend API using JWTs or secure cookies.
- **Service Worker Caching**: The current service worker focuses heavily on caching the basic shell to prevent hard crashes offline. However, dynamic routing transitions in Next.js might still throw network errors if full assets are not manually cached.

## Tests Mapping
The test suite is structured to independently verify specific components and behaviors mapping directly to the PRD:

- `tests/unit/slug.test.ts`: Verifies `getHabitSlug` logic (lowercase formatting, space collapse, special character removal).
- `tests/unit/validators.test.ts`: Verifies `validateHabitName` logic (empty rejection, length limit, valid parsing).
- `tests/unit/streaks.test.ts`: Verifies `calculateCurrentStreak` behavior (calculating consecutive days, handling empty lists, missing calendar days, ignoring duplicates).
- `tests/unit/habits.test.ts`: Verifies `toggleHabitCompletion` behavior (toggling completion strings immutably, preventing duplicates).
- `tests/integration/auth-flow.test.tsx`: Verifies the authentication boundary (signup submission, duplicate email prevention, login validation).
- `tests/integration/habit-form.test.tsx`: Verifies habit CRUD lifecycle without UI overhead (creating, validation rendering, editing with immutable fields preserved, toggling streaks).
- `tests/e2e/app.spec.ts`: Verifies the comprehensive end-to-end user workflows (splash screen redirects, route protections, end-to-end habit creation/completion, cache/offline resilience, and state retention after reloads).
