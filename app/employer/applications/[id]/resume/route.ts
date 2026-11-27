import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";
import pool from "@/lib/db";

import fs from "fs/promises";
import path from "path";

export const runtime = "nodejs";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. Authenticate user
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;

    if (!token) {
      return NextResponse.json(
        { message: "Authentication required." },
        { status: 401 }
      );
    }

    const user = await verifyToken(token);

    if (!user) {
      return NextResponse.json(
        { message: "Invalid or expired session." },
        { status: 401 }
      );
    }

    // 2. Only employers can download resumes
    if (user.role !== "employer") {
      return NextResponse.json(
        { message: "Employer access required." },
        { status: 403 }
      );
    }

    // 3. Get application ID
    const { id } = await params;

    const applicationId = Number(id);

    if (!Number.isInteger(applicationId) || applicationId <= 0) {
      return NextResponse.json(
        { message: "Invalid application ID." },
        { status: 400 }
      );
    }

    // 4. Fetch resume information
    const result = await pool.query(
      `SELECT
          resume_filename,
          resume_path,
          resume_original_name,
          resume_mime_type
       FROM applications
       WHERE id = $1`,
      [applicationId]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { message: "Application not found." },
        { status: 404 }
      );
    }

    const application = result.rows[0];

    if (!application.resume_path) {
      return NextResponse.json(
        { message: "No resume was uploaded for this application." },
        { status: 404 }
      );
    }

    // 5. Restrict file access to uploads/resumes
    const uploadDirectory = path.resolve(
      process.cwd(),
      "uploads",
      "resumes"
    );

    const filename = path.basename(application.resume_path);

    const filePath = path.resolve(
      uploadDirectory,
      filename
    );

    if (!filePath.startsWith(uploadDirectory + path.sep)) {
      return NextResponse.json(
        { message: "Invalid resume path." },
        { status: 403 }
      );
    }

    // 6. Check file exists
    try {
      await fs.access(filePath);
    } catch {
      return NextResponse.json(
        { message: "Resume file not found on server." },
        { status: 404 }
      );
    }

    // 7. Read file
    const fileBuffer = await fs.readFile(filePath);

    // 8. Determine content type
    const extension = path.extname(filename).toLowerCase();

    const contentTypes: Record<string, string> = {
      ".pdf": "application/pdf",
      ".doc": "application/msword",
      ".docx":
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    };

    const contentType =
      contentTypes[extension] ||
      "application/octet-stream";

    // 9. Safe download filename
    const originalName =
      application.resume_original_name ||
      application.resume_filename ||
      filename;

    const safeFilename = originalName.replace(
      /[\r\n"\\]/g,
      "_"
    );

    // 10. Return resume
    return new Response(new Uint8Array(fileBuffer), {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${safeFilename}"`,
        "Content-Length": fileBuffer.length.toString(),
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Resume download error:", error);

    return NextResponse.json(
      { message: "Failed to download resume." },
      { status: 500 }
    );
  }
}