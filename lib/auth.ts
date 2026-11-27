import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

function getSecretKey() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("JWT_SECRET must be set to at least 32 characters in .env.local");
  }
  return new TextEncoder().encode(secret);
}

export type UserRole = "job_seeker" | "employer";

export type AuthUser = {
  id: number;
  full_name: string;
  email: string;
  role: UserRole;
};

export async function createToken(user: AuthUser) {
  return new SignJWT({
    id: user.id,
    full_name: user.full_name,
    email: user.email,
    role: user.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecretKey());
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    if (
      typeof payload.id !== "number" ||
      typeof payload.full_name !== "string" ||
      typeof payload.email !== "string" ||
      (payload.role !== "job_seeker" && payload.role !== "employer")
    ) return null;
    return payload as AuthUser;
  } catch {
    return null;
  }
}

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;
  return token ? verifyToken(token) : null;
}

export async function requireRole(requiredRole: UserRole) {
  const user = await getCurrentUser();
  return user?.role === requiredRole ? user : null;
}
