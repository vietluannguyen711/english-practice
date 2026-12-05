"use server";

import { authenticatedApi } from "@/lib/api";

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

type UpdateUserProfileProps = {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
};

export async function updateUserProfile({
  firstName,
  lastName,
  dateOfBirth,
}: UpdateUserProfileProps) {
  try {
    const response = await authenticatedApi("/api/v1/users/me", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ firstName, lastName, dateOfBirth }),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      return {
        success: false,
        status: response.status,
        message: data?.message || "Không thể cập nhật thông tin người dùng.",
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

export async function uploadAvatar(formData: FormData) {
  try {
    const response = await authenticatedApi("/api/v1/users/me/avatar", {
      method: "PUT",
      body: formData,
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      return {
        success: false,
        status: response.status,
        message: data?.message || "Không thể cập nhật ảnh đại diện.",
      };
    }

    if (typeof data?.avatar !== "string" || !data.avatar) {
      return {
        success: false,
        status: response.status,
        message: "Dữ liệu ảnh đại diện trả về không hợp lệ.",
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
