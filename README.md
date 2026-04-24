# MediCare Pro

A medical-grade appointment booking system built with React + Vite + Tailwind CSS (JavaScript).

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:8080

## Build

```bash
npm run build
npm run preview
```

## Vercel Deploy

- Set `VITE_API_BASE_URL` to your deployed Laravel backend URL, for example `https://your-backend-domain.com/api`.
- Keep the `vercel.json` rewrite so direct refreshes on routes like `/auth` and `/dashboard` keep working.

## Features

- Patient Portal (browse doctors, book appointments)
- Doctor Dashboard (schedule, patient queue)
- Admin Panel (overview, doctors, departments, settings)
- Role switcher in the top-right header to toggle between views
