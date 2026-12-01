"use client";

import { refreshAccessToken } from "./authAction";

type ActionResult = {
  status: number | null;
};

type RefreshResult = {
  success: boolean;
  status: number | null;
  message?: string;
};

let refreshPromise: Promise<RefreshResult> | null = null;

export async function authenticatedAction<T extends ActionResult>(
  action: () => Promise<T>,
): Promise<T> {
  const result = await action();

  // Chỉ xử lý khi Access Token hết hạn hoặc không hợp lệ
  if (result.status !== 401) {
    return result;
  }

  // Tạo một Promise refresh dùng chung cho các request đồng thời
  if (!refreshPromise) {
    refreshPromise = refreshAccessToken().finally(() => {
      refreshPromise = null;
    });
  }

  const refreshResult = await refreshPromise;

  if (!refreshResult.success) {
    if (refreshResult.status === 401) {
      return result;
    }

    throw new Error(refreshResult.message ?? "Không thể làm mới Access Token.");
  }

  // Retry action ban đầu đúng một lần
  return action();
}
