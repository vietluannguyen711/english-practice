import { Suspense } from "react";
import { redirect } from "next/navigation";

import { getCurrentUser } from "@/app/actions/userAction";
import UserProfileClient from "./UserProfileClient";

async function ProfileContent() {
  const result = await getCurrentUser();

  if (result.success && result.data) {
    return <UserProfileClient user={result.data} />;
  }

  if (result.status === 401) {
    redirect("/api/auth/refresh");
  }

  return (
    <div className="p-6 text-center text-red-600">
      {result.message || "Không thể tải thông tin cá nhân."}
    </div>
  );
}

export default function UserProfilePage() {
  return (
    <Suspense
      fallback={<div className="p-6 text-center text-slate-500">Đang tải thông tin cá nhân...</div>}
    >
      <ProfileContent />
    </Suspense>
  );
}
