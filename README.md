# JobConnect - Project 9 Job Portal

A Next.js App Router job portal with PostgreSQL, JWT cookie authentication, two user roles (job seeker and employer), job posting, job search, applications, resume upload/download, and employer application status management.

## Requirements
- Node.js LTS (npm included)
- PostgreSQL installed and running
- VS Code (recommended)

## 1. Extract and install
Extract the project ZIP, open the `job-portal` folder in VS Code, then run:

```cmd
npm install
```

## 2. Create PostgreSQL database
In pgAdmin, create a database named `jobconnect`. Open Query Tool for it and run the contents of `database/schema.sql` (included in the project root).

## 3. Configure environment
Copy `.env.example` to `.env.local` and update your PostgreSQL password. Use a JWT secret at least 32 characters long. Keep `.env.local` private and never upload it to GitHub.

## 4. Start development server
```cmd
npm run dev
```
Open http://localhost:3000 and leave the terminal running.

## 5. Suggested demo flow
1. Register as a Job Seeker and log in.
2. Browse a job and submit an application with an optional resume PDF/DOC/DOCX (maximum 5 MB).
3. Log out, register as Employer, and log in.
4. Post a job.
5. Open Employer Applications to review applicants for jobs owned by that employer and change application status.
6. Log out, return to Job Seeker, and browse jobs.

## URLs
- Home: `/`
- Register: `/register`
- Login: `/login`
- Browse Jobs: `/jobs`
- Job details: `/jobs/[id]`
- Apply: `/jobs/[id]/apply`
- Post Job: `/employer/jobs/new`
- Employer Applications: `/employer/applications`
- Database test: `/api/db-test`

## Helpful commands
```cmd
npm run dev
npm run build
npm run lint
```

## Resume files
Resumes are stored locally under `uploads/resumes/`. This directory is excluded from the source ZIP so personal documents are not included. Create it as needed; the upload API creates it automatically. Do not use local file storage for production deployments with ephemeral server filesystems.

## Notes
- The homepage currently includes sample/demo job cards; `/jobs` reads live jobs from PostgreSQL.
- Legacy jobs without an `employer_id` are visible in the public job listing but are not associated with an employer dashboard.
- This is an academic demo. For production, add CSRF protection, rate limiting, email verification, and managed file storage.
