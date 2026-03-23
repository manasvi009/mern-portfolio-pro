# MERN Portfolio Pro

A modern, recruiter-friendly MERN stack portfolio with a polished public site and a secure admin dashboard.

## Stack
- Frontend: React, Vite, Tailwind CSS, Framer Motion, Axios, React Router, React Hot Toast
- Backend: Node.js, Express, MongoDB, Mongoose, JWT auth, Multer uploads, Express Validator
- Deployment target: Vercel for frontend, Render for backend

## Features
- Premium responsive portfolio UI with dark/light mode
- Smooth-scroll navigation with active section highlight
- Dynamic projects, skills, certificates, timeline, services, and profile content
- Recruiter-friendly hero, resume, and contact sections
- Admin login with JWT-protected dashboard
- CRUD management for projects, skills, certificates, and timeline
- Profile CMS for personal info, social links, services, and resume data
- Contact form with backend validation and MongoDB storage
- Local file upload support for project images, certificates, profile image, and resume
- Seed script with sample portfolio data and admin account

## Folder Structure
- `frontend/` React application
- `backend/` Express API and MongoDB models
- `render.yaml` Render deployment blueprint for backend

## Local Setup
### 1. Backend
Copy `backend/.env.example` to `backend/.env` and fill values.

Install and run:
```bash
cd backend
npm install
npm run seed
npm run dev
```

### 2. Frontend
Copy `frontend/.env.example` to `frontend/.env`.

Install and run:
```bash
cd frontend
npm install
npm run dev
```

## Default Seeded Admin
- Email: value from `ADMIN_EMAIL` in `backend/.env`
- Password: value from `ADMIN_PASSWORD` in `backend/.env`

If you use the example values, the default login is:
- Email: `admin@example.com`
- Password: `ChangeMe123!`

## API Overview
- `GET /api/public/portfolio` portfolio bundle for public site
- `POST /api/auth/login` admin login
- `GET /api/admin/dashboard` protected admin dashboard data
- `PUT /api/admin/profile` protected profile update
- `POST /api/admin/:collection` protected create for `projects`, `skills`, `certificates`, `timeline`
- `PUT /api/admin/:collection/:id` protected update
- `DELETE /api/admin/:collection/:id` protected delete
- `POST /api/contact` contact form submission
- `POST /api/upload/:folder` protected file upload for `projects`, `certificates`, `profiles`, `resumes`

## Deployment
### Frontend on Vercel
- Import the `frontend` folder into Vercel
- Add `VITE_API_URL=https://your-render-backend.onrender.com/api`
- `vercel.json` is included for SPA routing

### Backend on Render
- Create a MongoDB database and copy the connection string
- Deploy using `render.yaml` or connect the `backend` folder directly
- Set environment variables from `backend/.env.example`
- After first deploy, run the seed script once if you want sample content

## Verification Completed
- Frontend production build passed
- Backend app import check passed

## Notes
- Uploads are stored locally under `backend/uploads`
- For production image hosting, you can swap local storage for Cloudinary later without changing the admin UX much
- Nodemailer is optional and activates only when SMTP variables are provided
