import { Suspense } from "react";
import { protectedApi } from "@/lib/api";
import SessionRefresh from "@/app/components/SessionRefresh";
import ProfileClient from "./ProfileClient";

export default function ProfilePage() {
  return (
    <Suspense fallback={<p>Đang tải thông tin...</p>}>
      <ProfileContent />
    </Suspense>
  );
}

async function ProfileContent() {
  let response;

  try {
    response = await protectedApi("/api/v1/users/me");
  } catch {
    return <p>Không thể kết nối đến máy chủ.</p>;
  }

  if (response.status === 401) {
    return <SessionRefresh />;
  }

  if (!response.ok) {
    return <p>Không thể tải thông tin cá nhân.</p>;
  }

  const user = await response.json();

  return <ProfileClient user={user} />;
}
