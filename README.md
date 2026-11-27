# PES1PG25CA432-Sindhu_S_B
# JobConnect – Job Portal

A full-stack web-based job portal developed using Next.js, TypeScript, and PostgreSQL. The application connects job seekers with employers by providing job search, job posting, application submission, resume upload, and application management features.

## Project Overview

JobConnect provides two types of users:

- **Job Seeker:** Can register, log in, browse job listings, view job details, apply for jobs, and upload resumes.
- **Employer:** Can register, log in, post job vacancies, view applications received, and update application statuses.

The application uses PostgreSQL to store user accounts, job listings, and application information.

## Features

### Authentication and Authorization
- User registration and login
- Password-based authentication
- JWT-based authentication
- Role-based access control
- Protected routes and API endpoints
- Logout functionality

### Job Seeker Features
- Browse available job listings
- Search and filter jobs
- View complete job details
- Apply for jobs
- Submit applicant details and cover letters
- Upload resumes in PDF, DOC, or DOCX format
- Prevent duplicate applications to the same job

### Employer Features
- Post new job vacancies
- Provide job title, company, location, salary, employment type, category, description, and skills
- View received applications
- View applicant details
- Filter applications by status
- Update application status:
  - Pending
  - Reviewed
  - Selected
  - Rejected

### Resume Upload
- Supported file formats: PDF, DOC, DOCX
- Maximum file size: 5 MB
- File extension validation
- MIME type validation
- File signature validation
- Unique filenames for uploaded resumes

### Database
PostgreSQL is used for persistent storage.

Main tables:
- `users`
- `jobs`
- `applications`

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | Next.js |
| Programming Language | TypeScript |
| UI | React |
| Styling | CSS |
| Backend | Next.js API Routes |
| Database | PostgreSQL |
| Database Driver | pg |
| Authentication | JWT |
| Token Library | jose |
| File Handling | Node.js File System |
| Development Environment | Visual Studio Code |

## Project Structure

```text
job-portal/
│
├── app/
│   ├── api/
│   │   ├── applications/
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   ├── logout/
│   │   │   ├── me/
│   │   │   └── register/
│   │   ├── jobs/
│   │   └── resumes/
│   │
│   ├── employer/
│   │   ├── applications/
│   │   └── jobs/
│   │       └── new/
│   │
│   ├── jobs/
│   │   ├── [id]/
│   │   │   └── apply/
│   │   └── page.tsx
│   │
│   ├── login/
│   ├── register/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── lib/
│   ├── auth.ts
│   └── db.ts
│
├── public/
├── uploads/
│   └── resumes/
│
├── .env.local
├── .gitignore
├── package.json
└── README.md
```

*Note: The folder structure may vary slightly depending on the final version of the project.*

## Prerequisites

Install the following before running the project:

- Node.js
- npm
- PostgreSQL
- Visual Studio Code

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/SindhuSB8/PES1PG25CA432-Sindhu_S_B.git
```

Navigate to the project directory:

```bash
cd PES1PG25CA432-Sindhu_S_B
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create PostgreSQL Database

Open PostgreSQL and create the database:

```sql
CREATE DATABASE jobconnect;
```

Connect to the database:

```sql
\c jobconnect
```

Create the required tables according to the project's database schema.

### 4. Configure Environment Variables

Create a file named `.env.local` in the project root.

Configure your local database connection:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_postgresql_password
DB_NAME=jobconnect

JWT_SECRET=your_secure_secret_key
```

Replace the database password and JWT secret with your own values.

**Do not upload `.env.local` to GitHub.**

### 5. Start the Development Server

```bash
npm run dev
```

Open the application in your browser:

http://localhost:3000

## Application Workflow

### Job Seeker Workflow

1. Register an account as a job seeker.
2. Log in.
3. Browse available jobs.
4. Search and filter job listings.
5. Open a job details page.
6. Fill out the application form.
7. Upload a resume.
8. Submit the application.
9. Receive confirmation of successful submission.

### Employer Workflow

1. Register an account as an employer.
2. Log in.
3. Open the Post Job page.
4. Enter job information.
5. Submit the job listing.
6. Open the Employer Applications dashboard.
7. Review submitted applications.
8. Update candidate application status.

## Database Design

### Users

Stores registered user information.

| Column | Description |
|---|---|
| id | User ID |
| full_name | User's full name |
| email | Email address |
| password | Hashed password |
| role | job_seeker or employer |
| created_at | Account creation date |

### Jobs

Stores job vacancy details.

| Column | Description |
|---|---|
| id | Job ID |
| title | Job title |
| company | Company name |
| location | Job location |
| employment_type | Employment type |
| salary | Salary information |
| category | Job category |
| description | Job description |
| skills | Required skills |
| employer_id | Employer who posted the job |
| created_at | Posting date |

### Applications

Stores applications submitted by job seekers.

| Column | Description |
|---|---|
| id | Application ID |
| job_id | Related job ID |
| applicant_name | Applicant name |
| email | Applicant email |
| phone | Contact number |
| cover_letter | Cover letter |
| resume_filename | Stored resume filename |
| resume_path | Resume storage path |
| resume_original_name | Original filename |
| resume_mime_type | Resume MIME type |
| resume_size | Resume file size |
| status | Application status |
| applied_at | Application submission date |

## Security and Validation

The application includes:

- Authentication checks for protected API routes
- JWT token verification
- Role-based authorization
- Required-field validation
- Email validation
- Phone number validation
- Duplicate application prevention
- Resume size validation
- Resume extension validation
- MIME type validation
- File signature validation
- Parameterized SQL queries to reduce SQL injection risks

## Testing

The following test cases can be performed:

| Test Case | Expected Result |
|---|---|
| Register a new user | Account created |
| Login with valid credentials | Login successful |
| Login with invalid credentials | Error displayed |
| Browse jobs | Job listings displayed |
| Open job details | Job details displayed |
| Submit valid application | Application saved |
| Submit duplicate application | Duplicate rejected |
| Upload valid PDF resume | File accepted |
| Upload unsupported file | File rejected |
| Upload resume larger than 5 MB | File rejected |
| Post job as employer | Job created |
| Access employer page as job seeker | Access denied |
| Update application status | Status updated |
| Logout | Session terminated |

## Screenshots

Add screenshots of the application here after testing.

Suggested screenshots:

1. Home page
2. Registration page
3. Login page
4. Job listings
5. Search and filtering
6. Job details
7. Application form
8. Application submission success
9. Resume upload
10. Employer dashboard
11. Post job form
12. Applications received
13. Application status update

## Future Enhancements

- Resume download for employers
- Job seeker application tracking dashboard
- Employer-specific job listings
- Email notifications
- Improved search and filtering
- Cloud-based resume storage
- Production deployment
- Responsive improvements for mobile devices

## Author

**Sindhu S B**

MCA Student

GitHub: https://github.com/SindhuSB8

## Repository

https://github.com/SindhuSB8/PES1PG25CA432-Sindhu_S_B

---

*JobConnect – Connecting talented people with great opportunities.*
