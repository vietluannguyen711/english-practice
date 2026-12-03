import "server-only";
import { cookies } from "next/headers";

export async function refreshAccessToken() {
  const backendApi = process.env.BACKEND_API;

  if (!backendApi) {
    return { success: false, status: null };
  }

  const cookieStore = await cookies();
  const refreshToken = cookieStore.get("refreshToken")?.value;

  if (!refreshToken) {
    cookieStore.delete("accessToken");
    cookieStore.delete("refreshToken");

    return { success: false, status: 401 };
  }

  try {
    const response = await fetch(`${backendApi}/api/v1/auth/refresh`, {
      method: "POST",
      headers: {
        Cookie: `refreshToken=${refreshToken}`,
      },
      cache: "no-store",
    });

    if (response.status === 401) {
      cookieStore.delete("accessToken");
      cookieStore.delete("refreshToken");

      return { success: false, status: 401 };
    }

    if (!response.ok) {
      return { success: false, status: response.status };
    }

    const data = await response.json();

    if (typeof data?.accessToken !== "string" || !data.accessToken) {
      return { success: false, status: null };
    }

    cookieStore.set("accessToken", data.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60,
    });

    return { success: true, status: 200 };
  } catch {
    return { success: false, status: null };
  }
}
