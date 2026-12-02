import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get("refreshToken")?.value;

  // Không có Refresh Token
  if (!refreshToken) {
    const response = NextResponse.redirect(new URL("/auth", request.url));

    response.cookies.delete("accessToken");
    response.cookies.delete("refreshToken");

    return response;
  }

  const backendApi = process.env.BACKEND_API;

  if (!backendApi) {
    return NextResponse.redirect(new URL("/profile?error=refresh_failed", request.url));
  }

  try {
    const backendResponse = await fetch(`${backendApi}/api/v1/auth/refresh`, {
      method: "POST",
      headers: {
        Cookie: `refreshToken=${refreshToken}`,
      },
      cache: "no-store",
    });

    const data = await backendResponse.json().catch(() => null);

    // Refresh Token hết hạn hoặc không hợp lệ
    if (backendResponse.status === 401) {
      const response = NextResponse.redirect(new URL("/auth", request.url));

      response.cookies.delete("accessToken");
      response.cookies.delete("refreshToken");

      return response;
    }

    // Backend gặp lỗi hoặc phản hồi không hợp lệ
    if (!backendResponse.ok || typeof data?.accessToken !== "string" || !data.accessToken) {
      return NextResponse.redirect(new URL("/profile?error=refresh_failed", request.url));
    }

    // Refresh thành công
    const response = NextResponse.redirect(new URL("/profile", request.url));

    response.cookies.set("accessToken", data.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60,
    });

    return response;
  } catch {
    // Lỗi mạng: giữ nguyên Cookie
    return NextResponse.redirect(new URL("/profile?error=refresh_failed", request.url));
  }
}
