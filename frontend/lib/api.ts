import "server-only";
import { cookies } from "next/headers";
import { refreshAccessToken } from "./refreshAccessToken";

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
export async function authenticatedApi(path: string, options: RequestInit = {}) {
  let response = await protectedApi(path, options);

  if (response.status !== 401) {
    return response;
  }

  const refresh = await refreshAccessToken();

  if (!refresh.success) {
    return response;
  }

  // Retry đúng một lần
  return protectedApi(path, options);
}
