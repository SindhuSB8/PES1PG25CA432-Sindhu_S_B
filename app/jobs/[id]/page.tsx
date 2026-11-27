"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";

type Job = {
  id: number;
  title: string;
  company: string;
  location: string;
  employment_type: string;
  salary: string;
  category: string;
  description: string;
  skills: string | null;
};

export default function JobDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchJob() {
      try {
        const response = await fetch(`/api/jobs/${id}`);

        if (!response.ok) {
          throw new Error("Job not found");
        }

        const data = await response.json();
        setJob(data);
      } catch {
        setError("Unable to load job details.");
      } finally {
        setLoading(false);
      }
    }

    fetchJob();
  }, [id]);

  if (loading) {
    return (
      <main className="job-details-page">
        <div className="job-details-loading">
          Loading job details...
        </div>
      </main>
    );
  }

  if (error || !job) {
    return (
      <main className="job-details-page">
        <div className="job-not-found">
          <h1>Job Not Found</h1>
          <p>The job may have been removed or does not exist.</p>

          <Link href="/jobs" className="job-details-primary-btn">
            Browse Jobs
          </Link>
        </div>
      </main>
    );
  }

  const skills = job.skills
    ? job.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean)
    : [];

  return (
    <main className="job-details-page">

      {/* Navbar */}
      <nav className="navbar">
        <Link href="/" className="logo">
          Job<span>Connect</span>
        </Link>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/jobs">Find Jobs</Link>
          <Link href="/login">Login</Link>
          <Link href="/register">Register</Link>
        </div>
      </nav>

      {/* Main content */}
      <div className="job-details-wrapper">

        {/* Back link */}
        <Link href="/jobs" className="job-details-back">
          ← Back to Jobs
        </Link>

        {/* Job header */}
        <section className="job-details-header">

          <div className="job-details-company-logo">
            {job.company.charAt(0).toUpperCase()}
          </div>

          <div className="job-details-header-content">
            <span className="job-details-category">
              {job.category || "General"}
            </span>

            <h1>{job.title}</h1>

            <h2>{job.company}</h2>

            <div className="job-details-meta">
              <span>📍 {job.location}</span>
              <span>💼 {job.employment_type}</span>
              <span>💰 {job.salary}</span>
            </div>
          </div>

        </section>

        {/* Content layout */}
        <div className="job-details-grid">

          {/* Left side */}
          <div className="job-details-main">

            {/* Description */}
            <section className="job-details-card">
              <h2>Job Description</h2>

              <p className="job-details-description">
                {job.description}
              </p>
            </section>

            {/* Skills */}
            <section className="job-details-card">
              <h2>Required Skills</h2>

              {skills.length > 0 ? (
                <div className="job-details-skills">
                  {skills.map((skill, index) => (
                    <span
                      key={index}
                      className="job-details-skill-tag"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p>No specific skills listed.</p>
              )}
            </section>

            {/* Job information */}
            <section className="job-details-card">
              <h2>Job Information</h2>

              <div className="job-info-list">

                <div className="job-info-item">
                  <span>Job Category</span>
                  <strong>{job.category || "Not specified"}</strong>
                </div>

                <div className="job-info-item">
                  <span>Employment Type</span>
                  <strong>{job.employment_type}</strong>
                </div>

                <div className="job-info-item">
                  <span>Location</span>
                  <strong>{job.location}</strong>
                </div>

                <div className="job-info-item">
                  <span>Salary</span>
                  <strong>{job.salary}</strong>
                </div>

              </div>
            </section>

          </div>

          {/* Right sidebar */}
          <aside className="job-details-sidebar">

            {/* Apply card */}
            <section className="job-details-card apply-job-card">
              <h2>Apply for this Job</h2>

              <p>
                Interested in this opportunity? Submit your
                application to get started.
              </p>

              <Link
                href={`/jobs/${job.id}/apply`}
                className="job-details-primary-btn"
              >
                Apply Now
              </Link>

              <Link
                href="/jobs"
                className="job-details-secondary-btn"
              >
                Browse Other Jobs
              </Link>
            </section>

            {/* Company card */}
            <section className="job-details-card company-details-card">
              <h2>About the Company</h2>

              <div className="company-details-content">
                <div className="company-small-logo">
                  {job.company.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h3>{job.company}</h3>
                  <p>📍 {job.location}</p>
                </div>
              </div>
            </section>

          </aside>

        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <h3>
          Job<span>Connect</span>
        </h3>

        <p>Connecting talented people with great opportunities.</p>

        <p>© 2026 JobConnect. Job Portal Project.</p>
      </footer>

    </main>
  );
}