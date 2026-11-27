"use client";

import { useEffect, useState } from "react";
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
  skills: string;
};

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch jobs from PostgreSQL through our API
  useEffect(() => {
    async function fetchJobs() {
      try {
        const response = await fetch("/api/jobs");

        if (!response.ok) {
          throw new Error("Failed to load jobs");
        }

        const data = await response.json();

        setJobs(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load jobs. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchJobs();
  }, []);

  // Filter jobs
  const filteredJobs = jobs.filter((job) => {
    const searchText = keyword.toLowerCase();
    const searchLocation = location.toLowerCase();

    const matchesKeyword =
      job.title.toLowerCase().includes(searchText) ||
      job.company.toLowerCase().includes(searchText) ||
      (job.skills || "").toLowerCase().includes(searchText) ||
      (job.category || "").toLowerCase().includes(searchText);

    const matchesLocation =
      job.location.toLowerCase().includes(searchLocation);

    const matchesType =
      jobType === "" || job.employment_type === jobType;

    return matchesKeyword && matchesLocation && matchesType;
  });

  function resetFilters() {
    setKeyword("");
    setLocation("");
    setJobType("");
  }

  return (
    <main>
      {/* Navbar */}
      <nav className="navbar">
        <Link href="/" className="logo">
          Job<span>Connect</span>
        </Link>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/jobs">Find Jobs</Link>
          <Link href="/employer/jobs/new">Post a Job</Link>
        </div>

        <Link href="/employer/jobs/new" className="post-btn">
          Post a Job
        </Link>
      </nav>

      {/* Hero */}
      <section className="jobs-hero">
        <h1>Find Your Dream Job</h1>
        <p>
          Discover opportunities that match your skills and career goals.
        </p>
      </section>

      {/* Filters */}
      <section className="job-search-container">
        <div className="filter-box">
          <div className="filter-input">
            <label>Job Title / Keyword</label>

            <input
              type="text"
              placeholder="Search jobs, skills or companies"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>

          <div className="filter-input">
            <label>Location</label>

            <input
              type="text"
              placeholder="Enter location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <div className="filter-input">
            <label>Job Type</label>

            <select
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
            >
              <option value="">All Types</option>
              <option value="Full Time">Full Time</option>
              <option value="Part Time">Part Time</option>
              <option value="Internship">Internship</option>
              <option value="Contract">Contract</option>
            </select>
          </div>

          <button
            className="filter-reset"
            onClick={resetFilters}
          >
            Reset
          </button>
        </div>
      </section>

      {/* Jobs List */}
      <section className="all-jobs">
        <div className="results-heading">
          <div>
            <h2>Available Jobs</h2>

            <p>
              {loading
                ? "Loading jobs..."
                : `${filteredJobs.length} jobs found`}
            </p>
          </div>

          <Link href="/employer/jobs/new" className="post-btn">
            + Post a Job
          </Link>
        </div>

        {loading && (
          <div className="empty-jobs">
            <h3>Loading jobs...</h3>
            <p>Please wait while we fetch the jobs from the database.</p>
          </div>
        )}

        {error && (
          <div className="empty-jobs">
            <h3>Something went wrong</h3>
            <p>{error}</p>

            <button
              className="filter-reset"
              onClick={() => window.location.reload()}
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && filteredJobs.length === 0 && (
          <div className="empty-jobs">
            <div>🔍</div>
            <h3>No jobs found</h3>
            <p>Try changing your search or filters.</p>

            <button
              className="filter-reset"
              onClick={resetFilters}
            >
              Clear Filters
            </button>
          </div>
        )}

        {!loading && !error && filteredJobs.length > 0 && (
          <div className="database-jobs-grid">
            {filteredJobs.map((job) => (
              <div className="database-job-card" key={job.id}>
                <div className="database-job-top">
                  <div className="database-job-logo">
                    💼
                  </div>

                  <span className="database-job-type">
                    {job.employment_type}
                  </span>
                </div>

                <h3>{job.title}</h3>

                <p className="database-job-company">
                  {job.company}
                </p>

                <div className="database-job-meta">
                  <span>📍 {job.location}</span>
                  <span>💰 {job.salary}</span>
                  <span>🏷️ {job.category}</span>
                </div>

                <p className="database-job-description">
                  {job.description}
                </p>

                {job.skills && (
                  <div className="database-job-skills">
                    <strong>Skills:</strong> {job.skills}
                  </div>
                )}

                <Link
                  href={`/jobs/${job.id}`}
                  className="database-job-details"
                >
                  View Details →
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>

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