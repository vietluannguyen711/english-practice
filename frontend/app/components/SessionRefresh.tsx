"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { refreshSession } from "@/app/actions/authAction";

export default function SessionRefresh() {
  const router = useRouter();
  const started = useRef(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (started.current) return;

    started.current = true;

    async function refresh() {
      try {
        const result = await refreshSession();

        if (result.success) {
          router.refresh();
          return;
        }

        if (result.status === 401) {
          router.replace("/auth");
          return;
        }

        setError(true);
      } catch {
        setError(true);
      }
    }

    refresh();
  }, [router]);

  if (error) {
    return <p>Không thể kết nối đến máy chủ.</p>;
  }

  return <p>Đang xác thực phiên đăng nhập...</p>;
}
