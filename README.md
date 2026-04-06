# Frontend Authentication & User Dashboard

This is the frontend for the assignment. I only worked on the frontend side and did not change the server code.

## What it does

- Register new user
- Login with token saved in `localStorage`
- Protect the dashboard for logged-in users only
- Fetch and show user profiles from the backend

## How to run

Start the backend first and
Then start the frontend:

```bash
npm install
npm run dev
```

Build the app:

```bash
npm run build
```

## Notes

- Forms are built with `react-hook-form`.
- Used shadcn `Input`, `Button`, `Form`, `card`, components as required.
- API calls use `axios`.
- Unauthorized users are sent back to login.
- The dashboard shows loading, error, and empty states.
