import "server-only";
import { cookies } from "next/headers";

const BACKEND_API = process.env.BACKEND_API;

export async function publicApi(path: string, options: RequestInit = {}) {
  if (!BACKEND_API) {
    throw new Error("Cấu hình máy chủ chưa hợp lệ.");
  }

  return fetch(`${BACKEND_API}${path}`, {
    ...options,
    cache: "no-store",
  });
}

export async function protectedApi(path: string, options: RequestInit = {}) {
  if (!BACKEND_API) {
    throw new Error("Cấu hình máy chủ chưa hợp lệ.");
  }

  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;

  const headers = new Headers(options.headers);

  if (accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }

  return fetch(`${BACKEND_API}${path}`, {
    ...options,
    headers,
    cache: "no-store",
  });
}
