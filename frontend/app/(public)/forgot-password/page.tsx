"use client";
import { ArrowLeft, KeyRound, Mail } from "lucide-react";
import Link from "next/link";

import { forgotPassword } from "@/app/actions/authAction";
import { useToast } from "@/app/context/useToast";
import Button from "@/components/forms/Button";
import TextInput from "@/components/forms/TextInput";
import { useState } from "react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState<string>("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();
  const [formData, setFormData] = useState({ email: "" });
  const handleForgotPassword = async () => {
    try {
      setLoading(true);
      const result = await forgotPassword({ email });
      if (!result.success) {
        setError(result.message);
        showToast(result.message, "error");
        return;
      }
      showToast(result.message, "success");
    } catch {
      setError("Lỗi xảy ra");
    } finally {
      setLoading(false);
    }
  };
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">
      <section className="flex w-full max-w-md flex-col rounded-2xl border border-white bg-white px-6 py-10 shadow-sm sm:px-10">
        {/* Logo */}
        <Link href="/" className="mb-10 flex items-center justify-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
            <KeyRound size={23} />
          </div>

          <div>
            <p className="text-base font-bold tracking-tight text-slate-900">English Practice</p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              Learn every day
            </p>
          </div>
        </Link>

        {/* Heading */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-100 bg-emerald-50 text-emerald-700">
            <KeyRound size={29} />
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Quên mật khẩu?
          </h1>

          <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-500">
            Nhập địa chỉ email của bạn. Chúng tôi sẽ gửi hướng dẫn đặt lại mật khẩu.
          </p>
        </div>

        {/* Form - Static UI */}
        <div className="space-y-5">
          <TextInput
            id="email"
            icon={Mail}
            label="Địa chỉ email"
            type="email"
            placeholder="name@example.com"
            autoComplete="email"
            required
            className="h-12 rounded-xl"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />

          <Button
            variant="primary"
            size="lg"
            type="button"
            className="w-full rounded-xl"
            onClick={handleForgotPassword}
            disabled={loading}
          >
            Gửi yêu cầu đặt lại mật khẩu
          </Button>
        </div>

        {/* Back to login */}
        <div className="mt-8 flex justify-center">
          <Link
            href="/auth"
            className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-emerald-700"
          >
            <ArrowLeft size={16} />
            Quay lại đăng nhập
          </Link>
        </div>
      </section>
    </main>
  );
}
