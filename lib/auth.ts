import { cookies } from "next/headers";

export const AUTH_COOKIE = "notes-auth";

export function isAuthenticatedValue(value: string | undefined): boolean {
  return value === process.env.ADMIN_PASSWORD;
}

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const authCookie = cookieStore.get(AUTH_COOKIE);
  return isAuthenticatedValue(authCookie?.value);
}
