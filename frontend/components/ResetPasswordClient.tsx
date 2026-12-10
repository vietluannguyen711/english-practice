"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, KeyRound, LockKeyhole } from "lucide-react";

import TextInput from "@/components/forms/TextInput";
import Button from "@/components/forms/Button";
import { resetPassword } from "../app/actions/authAction";
import { useToast } from "../app/context/useToast";

type Props = {
  token: string;
};

export default function ResetPasswordClient({ token }: Props) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const { showToast } = useToast();
  const router = useRouter();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Mật khẩu xác nhận không khớp.");
      return;
    }

    setLoading(true);

    try {
      const result = await resetPassword({
        token,
        newPassword: password,
      });

      if (!result.success) {
        setError(result.message);
        showToast(result.message, "error");
        return;
      }

      setIsSuccess(true);
      showToast("Đặt lại mật khẩu thành công.", "success");
    } catch {
      const message = "Đã xảy ra lỗi. Vui lòng thử lại.";
      setError(message);
      showToast(message, "error");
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

        {!token ? (
          <>
            <div className="mb-8 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-red-100 bg-red-50 text-red-600">
                <KeyRound size={29} />
              </div>

              <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                Link không hợp lệ
              </h1>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Không tìm thấy mã đặt lại mật khẩu. Vui lòng yêu cầu một link mới.
              </p>
            </div>

            <Link
              href="/forgot-password"
              className="flex h-12 items-center justify-center rounded-xl bg-emerald-600 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              Yêu cầu link mới
            </Link>
          </>
        ) : isSuccess ? (
          <>
            <div className="mb-8 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-100 bg-emerald-50 text-emerald-700">
                <KeyRound size={29} />
              </div>

              <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                Đặt lại mật khẩu thành công!
              </h1>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Mật khẩu của bạn đã được cập nhật. Hãy đăng nhập bằng mật khẩu mới.
              </p>
            </div>

            <Button
              variant="primary"
              size="lg"
              className="w-full rounded-xl"
              type="button"
              onClick={() => router.push("/auth")}
            >
              Đăng nhập
            </Button>
          </>
        ) : (
          <>
            {/* Heading */}
            <div className="mb-8 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-100 bg-emerald-50 text-emerald-700">
                <KeyRound size={29} />
              </div>

              <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Đặt lại mật khẩu
              </h1>

              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-500">
                Tạo mật khẩu mới để tiếp tục sử dụng tài khoản của bạn.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
                >
                  {error}
                </p>
              )}

              <TextInput
                id="password"
                icon={LockKeyhole}
                label="Mật khẩu mới"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                setShowPassword={setShowPassword}
                showPassword={showPassword}
                placeholder="Nhập mật khẩu mới"
                helperText="Mật khẩu phải có ít nhất 8 ký tự."
                required
                minLength={8}
                autoComplete="new-password"
                className="h-12 rounded-xl"
              />

              <TextInput
                id="confirmPassword"
                icon={LockKeyhole}
                label="Xác nhận mật khẩu"
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                setShowConfirmPassword={setShowConfirmPassword}
                showConfirmPassword={showConfirmPassword}
                placeholder="Nhập lại mật khẩu mới"
                required
                minLength={8}
                autoComplete="new-password"
                className="h-12 rounded-xl"
              />

              <Button
                variant="primary"
                size="lg"
                className="w-full rounded-xl"
                type="submit"
                loading={loading}
              >
                Đặt lại mật khẩu
              </Button>
            </form>
          </>
        )}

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
