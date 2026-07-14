# TODO (Role-specific auth + dashboards)

## Step 1
- Add role-specific auth pages:
  - src/pages/auth/LoginUser.jsx
  - src/pages/auth/LoginTrainer.jsx
  - src/pages/auth/LoginAdmin.jsx
  - src/pages/auth/SignupUser.jsx
  - src/pages/auth/SignupTrainer.jsx
  - src/pages/auth/SignupAdmin.jsx (if needed)

## Step 2
- Update routing in src/App.jsx:
  - /login -> role chooser (or redirect)
  - /login/user, /login/trainer, /login/admin
  - /signup/user, /signup/trainer, /signup/admin
  - Split dashboard routes:
    - /dashboard/user/*
    - /dashboard/trainer/*

## Step 3
- Update src/pages/Dashboard/Dashboard.jsx to be user-only.

## Step 4
- Update src/components/ProtectedRoute.jsx:
  - Mismatch redirects should go to correct base:
    - user -> /dashboard/user
    - trainer -> /dashboard/trainer
    - admin -> /admin

## Step 5
- Update any sidebar/nav links that currently point to /dashboard/* so that:
  - trainer links use /dashboard/trainer/*
  - user links use /dashboard/user/*

## Step 6
- Build/test:
  - npm run build (and/or npm run dev)
  - Verify login/signup redirects and role-protected pages.

