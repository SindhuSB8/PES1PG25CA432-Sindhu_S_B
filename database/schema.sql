-- JobConnect Project 9 PostgreSQL schema
-- Run this in pgAdmin Query Tool against the jobconnect database.

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('job_seeker', 'employer')),
  created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS jobs (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  company VARCHAR(200) NOT NULL,
  location VARCHAR(200) NOT NULL,
  employment_type VARCHAR(50) NOT NULL,
  salary VARCHAR(100) NOT NULL,
  category VARCHAR(100) DEFAULT 'Other',
  description TEXT NOT NULL,
  skills TEXT DEFAULT '',
  created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  employer_id INTEGER REFERENCES users(id) ON DELETE CASCADE
);

ALTER TABLE jobs ADD COLUMN IF NOT EXISTS employer_id INTEGER;
DO $$ BEGIN
  ALTER TABLE jobs ADD CONSTRAINT jobs_employer_fk
    FOREIGN KEY (employer_id) REFERENCES users(id) ON DELETE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS applications (
  id SERIAL PRIMARY KEY,
  job_id INTEGER NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  applicant_name VARCHAR(150) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  cover_letter TEXT DEFAULT '',
  resume_filename VARCHAR(255),
  status VARCHAR(20) NOT NULL DEFAULT 'Pending'
    CHECK (status IN ('Pending', 'Reviewed', 'Selected', 'Rejected')),
  applied_at TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  resume_path TEXT,
  resume_original_name TEXT,
  resume_mime_type VARCHAR(150),
  resume_size INTEGER
);

ALTER TABLE applications ADD COLUMN IF NOT EXISTS resume_path TEXT;
ALTER TABLE applications ADD COLUMN IF NOT EXISTS resume_original_name TEXT;
ALTER TABLE applications ADD COLUMN IF NOT EXISTS resume_mime_type VARCHAR(150);
ALTER TABLE applications ADD COLUMN IF NOT EXISTS resume_size INTEGER;

CREATE INDEX IF NOT EXISTS jobs_created_at_idx ON jobs(created_at DESC);
CREATE INDEX IF NOT EXISTS jobs_employer_id_idx ON jobs(employer_id);
CREATE INDEX IF NOT EXISTS applications_job_id_idx ON applications(job_id);
CREATE INDEX IF NOT EXISTS applications_applied_at_idx ON applications(applied_at DESC);

-- Optional duplicate-prevention index. Run only after removing existing duplicates:
-- CREATE UNIQUE INDEX unique_job_applicant_email ON applications(job_id, LOWER(email));
