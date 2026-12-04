"use server";

import { authenticatedApi, protectedApi } from "@/lib/api";
import { refreshAccessToken } from "@/lib/refreshAccessToken";

export async function getCurrentUser() {
  try {
    let response = await authenticatedApi("/api/v1/users/me");

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      return {
        success: false,
        status: response.status,
        message: data?.message || "Không thể lấy thông tin người dùng.",
      };
    }

    return {
      success: true,
      status: response.status,
      data,
    };
  } catch {
    return {
      success: false,
      status: null,
      message: "Không thể kết nối đến máy chủ.",
    };
  }
}
