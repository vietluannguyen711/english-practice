"use server";

import { protectedApi } from "@/lib/api";
import { refreshAccessToken } from "@/lib/refreshAccessToken";

export async function getCurrentUser() {
  try {
    let response = await protectedApi("/api/v1/users/me");

    if (response.status === 401) {
      const refresh = await refreshAccessToken();

      if (!refresh.success) {
        return {
          success: false,
          status: refresh.status,
          message: "Phiên đăng nhập không hợp lệ.",
        };
      }

      // Retry đúng một lần
      response = await protectedApi("/api/v1/users/me");
    }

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
