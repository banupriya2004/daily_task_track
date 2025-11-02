# daily_task_track

Simple full-stack task tracker with time-based in-page alerts and automatic daily timesheet generation.

## Features
- Add / list / mark done / delete tasks
- Time-based in-page reminders (alerts shown inside the webpage)
- Simple time tracker that logs time per task (sent to backend)
- Generate daily timesheet (stored in DB)

## Tech stack
- Frontend: React (Vite)
- Backend: Node.js + Express
- Database: MySQL

## Quick setup

1. Create MySQL database and tables:
   - Import `backend/schema.sql` into your MySQL server.
   - Default DB user: `root`, password: `root` (adjust in `backend/.env` if needed)

2. Start backend:
```bash
cd backend
npm install
# create a .env file (example provided)
node server.js
```

3. Start frontend:
```bash
cd frontend
npm install
npm run dev
```

Frontend expects backend API at `http://localhost:4000/api` by default (Vite env is configured).

## Notes
- This project uses in-page alerts (no browser push notifications).
- Update `.env` files with your own credentials before deploying.
