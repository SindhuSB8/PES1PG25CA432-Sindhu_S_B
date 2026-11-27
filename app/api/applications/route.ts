import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import pool from "@/lib/db";
import { verifyToken } from "@/lib/auth";

// GET: Fetch applications belonging to logged-in employer
export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;

    if (!token) {
      return NextResponse.json(
        { message: "Please login first." },
        { status: 401 }
      );
    }

    const user = await verifyToken(token);

    if (!user) {
      return NextResponse.json(
        { message: "Invalid or expired token." },
        { status: 401 }
      );
    }

    if (user.role !== "employer") {
      return NextResponse.json(
        { message: "Only employers can view applications." },
        { status: 403 }
      );
    }

    // Fetch only applications for this employer's jobs
    const result = await pool.query(
      `
      SELECT
        a.id AS application_id,
        a.job_id,
        a.applicant_name,
        a.email,
        a.phone,
        a.cover_letter,
        a.resume_filename,
        a.resume_path,
        a.resume_original_name,
        a.resume_mime_type,
        a.resume_size,
        a.status,
        a.applied_at,
        j.title AS job_title,
        j.company,
        j.location
      FROM applications a
      JOIN jobs j ON a.job_id = j.id
      WHERE j.employer_id = $1
      ORDER BY a.applied_at DESC
      `,
      [user.id]
    );

    return NextResponse.json(result.rows);

  } catch (error) {
    console.error("GET Applications Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch applications." },
      { status: 500 }
    );
  }
}

// POST: Submit a job application
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      job_id,
      applicant_name,
      email,
      phone,
      cover_letter,
      resume_filename,
      resume_path,
      resume_original_name,
      resume_mime_type,
      resume_size,
    } = body;

    // 1. Validate required fields
    if (
      !job_id ||
      !applicant_name?.trim() ||
      !email?.trim() ||
      !phone?.trim()
    ) {
      return NextResponse.json(
        { message: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    // 2. Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        { message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // 3. Validate phone
    const phoneRegex = /^[0-9+\-\s()]{7,20}$/;

    if (!phoneRegex.test(phone.trim())) {
      return NextResponse.json(
        { message: "Please enter a valid phone number." },
        { status: 400 }
      );
    }

    // 4. Verify job exists
    const jobCheck = await pool.query(
      "SELECT id FROM jobs WHERE id = $1",
      [job_id]
    );

    if (jobCheck.rows.length === 0) {
      return NextResponse.json(
        { message: "Job not found." },
        { status: 404 }
      );
    }

    // 5. Prevent duplicate applications
    const duplicateCheck = await pool.query(
      `SELECT id
       FROM applications
       WHERE job_id = $1
       AND LOWER(email) = LOWER($2)
       LIMIT 1`,
      [job_id, email.trim()]
    );

    if (duplicateCheck.rows.length > 0) {
      return NextResponse.json(
        {
          message:
            "You have already applied for this job using this email address.",
        },
        { status: 409 }
      );
    }

    // 6. Validate resume size (5 MB max)
    if (
      resume_size !== null &&
      resume_size !== undefined &&
      Number(resume_size) > 5 * 1024 * 1024
    ) {
      return NextResponse.json(
        { message: "Resume must not exceed 5 MB." },
        { status: 400 }
      );
    }

    // 7. Insert application
    const result = await pool.query(
      `INSERT INTO applications
      (
        job_id,
        applicant_name,
        email,
        phone,
        cover_letter,
        resume_filename,
        resume_path,
        resume_original_name,
        resume_mime_type,
        resume_size
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      RETURNING *`,
      [
        job_id,
        applicant_name.trim(),
        email.trim().toLowerCase(),
        phone.trim(),
        cover_letter || "",
        resume_filename || null,
        resume_path || null,
        resume_original_name || null,
        resume_mime_type || null,
        resume_size || null,
      ]
    );

    return NextResponse.json(
      {
        message: "Application submitted successfully!",
        application: result.rows[0],
      },
      { status: 201 }
    );

  } catch (error: unknown) {
    console.error("Application error:", error);

    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "23505"
    ) {
      return NextResponse.json(
        { message: "You have already applied for this job." },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { message: "Failed to submit application." },
      { status: 500 }
    );
  }
}