import ResetPasswordClient from "@/components/ResetPasswordClient";
import { Suspense } from "react";

type Props = {
  searchParams: Promise<{
    token?: string;
  }>;
};

export default function ResetPasswordPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-100" />}>
      <ResetPasswordContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ResetPasswordContent({ searchParams }: Props) {
  const { token } = await searchParams;

  return <ResetPasswordClient token={token ?? ""} />;
}
