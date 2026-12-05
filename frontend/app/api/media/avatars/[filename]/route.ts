import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ filename: string }> },
) {
  const { filename } = await params;
  const backendApi = process.env.BACKEND_API;

  if (!backendApi) {
    return NextResponse.json({ message: "Backend API chưa được cấu hình." }, { status: 500 });
  }

  // Chỉ chấp nhận tên file UUID với định dạng ảnh hợp lệ.
  if (!/^[a-f0-9-]+\.(jpg|jpeg|png|webp)$/i.test(filename)) {
    return NextResponse.json({ message: "Tên file không hợp lệ." }, { status: 400 });
  }

  try {
    const response = await fetch(`${backendApi}/uploads/avatars/${encodeURIComponent(filename)}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return new NextResponse(null, { status: response.status });
    }

    const contentType = response.headers.get("content-type");

    if (!contentType?.startsWith("image/")) {
      return new NextResponse(null, { status: 502 });
    }

    return new NextResponse(response.body, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    return NextResponse.json({ message: "Không thể tải ảnh từ máy chủ." }, { status: 502 });
  }
}
