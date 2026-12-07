"use client";

import { useEffect, useState, type FormEvent } from "react";
import { UserProfile } from "@/types";
import { CalendarDays, Mail, ShieldCheck, UserRound, Pencil, X, ImagePlus } from "lucide-react";
import { updateUserProfile, uploadAvatar } from "@/app/actions/userAction";

interface UserProfileClientProps {
  user: UserProfile;
}

export default function ProfileClient({ user }: UserProfileClientProps) {
  const [profile, setProfile] = useState(user);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [avatarError, setAvatarError] = useState("");

  const [formData, setFormData] = useState({
    firstName: user.firstName ?? "",
    lastName: user.lastName ?? "",
    dateOfBirth: user.dateOfBirth ?? "",
  });

  const handleAvatarUpload = async () => {
    if (!selectedAvatar) {
      setAvatarError("Vui lòng chọn ảnh đại diện.");
      return;
    }

    setIsUploading(true);
    setAvatarError("");

    try {
      const formData = new FormData();
      formData.append("avatar", selectedAvatar);

      const result = await uploadAvatar(formData);

      if (!result.success) {
        setAvatarError(result.message);
        return;
      }

      setProfile((current) => ({
        ...current,
        avatar: result.data.avatar,
      }));

      setIsAvatarModalOpen(false);
      setSelectedAvatar(null);
    } catch {
      setAvatarError("Không thể tải ảnh đại diện lên.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setAvatarError("Chỉ chấp nhận ảnh JPG, JPEG, PNG hoặc WEBP.");
      setSelectedAvatar(null);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setAvatarError("Dung lượng ảnh tối đa là 5 MB.");
      setSelectedAvatar(null);
      return;
    }

    setAvatarError("");
    setSelectedAvatar(file);
  };
  const fullName = `${profile.firstName ?? ""} ${profile.lastName ?? ""}`.trim();

  const initials = [profile.firstName, profile.lastName]
    .filter(Boolean)
    .map((name) => name!.charAt(0).toUpperCase())
    .join("");

  const formatDate = (date?: string | null) => {
    if (!date) return "Chưa cập nhật";

    const parts = date.split("-");
    if (parts.length !== 3) return date;

    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  };

  const openEditModal = () => {
    setFormData({
      firstName: profile.firstName ?? "",
      lastName: profile.lastName ?? "",
      dateOfBirth: profile.dateOfBirth ?? "",
    });
    setError("");
    setIsModalOpen(true);
  };

  const closeEditModal = () => {
    if (isSubmitting) return;

    setIsModalOpen(false);
    setError("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const payload = {
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      dateOfBirth: formData.dateOfBirth,
    };

    if (!payload.firstName || !payload.lastName || !payload.dateOfBirth) {
      setError("Vui lòng nhập đầy đủ thông tin.");
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await updateUserProfile(payload);

      if (!result.success) {
        setError(result.message);
        return;
      }

      setProfile((current) => ({
        ...current,
        ...result.data,
      }));

      setIsModalOpen(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (!selectedAvatar) {
      setAvatarPreview("");
      return;
    }

    const previewUrl = URL.createObjectURL(selectedAvatar);
    setAvatarPreview(previewUrl);

    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [selectedAvatar]);

  const profileItems = [
    {
      label: "Tên",
      value: profile.firstName || "Chưa cập nhật",
      icon: UserRound,
    },
    {
      label: "Họ",
      value: profile.lastName || "Chưa cập nhật",
      icon: UserRound,
    },
    {
      label: "Địa chỉ Email",
      value: profile.email,
      icon: Mail,
    },
    {
      label: "Ngày sinh",
      value: formatDate(profile.dateOfBirth),
      icon: CalendarDays,
    },
    {
      label: "Vai trò",
      value: profile.role,
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">Hồ sơ</h2>
        <p className="mt-1 text-sm text-slate-500">
          Thông tin tài khoản và thông tin cá nhân của bạn.
        </p>
      </div>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="h-28 bg-gradient-to-r from-emerald-600 to-teal-500 sm:h-36" />

        <div className="px-5 pb-6 sm:px-8">
          <div className="-mt-12 flex flex-col gap-4 sm:-mt-14 sm:flex-row sm:items-end">
            <div className="flex shrink-0 flex-col items-center gap-2">
              <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-emerald-50 text-2xl font-bold text-emerald-700 shadow-sm sm:h-28 sm:w-28">
                {profile.avatar ? (
                  profile.avatar.startsWith("http") ? (
                    <img
                      src={`${profile.avatar}`}
                      alt={fullName || "Avatar"}
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <img
                      src={`/api/media/avatars/${profile.avatar.split("/").pop()}`}
                      alt={fullName || "Avatar"}
                      className="h-full w-full object-cover"
                    />
                  )
                ) : (
                  initials || "?"
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setAvatarError("");
                  setSelectedAvatar(null);
                  setIsAvatarModalOpen(true);
                }}
                className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:text-emerald-800"
              >
                <ImagePlus size={14} />
                Đổi ảnh
              </button>
            </div>

            <div className="min-w-0 flex-1 pb-1">
              <h3 className="truncate text-xl font-bold text-slate-900 sm:text-2xl">
                {fullName || "Chưa cập nhật"}
              </h3>
              <p className="mt-1 break-all text-sm text-slate-500">{profile.email}</p>
            </div>

            <button
              type="button"
              onClick={openEditModal}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              <Pencil size={16} />
              Chỉnh sửa hồ sơ
            </button>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-6">
            <h4 className="mb-5 text-base font-semibold text-slate-900">Thông tin cá nhân</h4>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {profileItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.label} className="flex min-w-0 gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                      <Icon size={19} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500">{item.label}</p>
                      <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-profile-title"
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <h3 id="edit-profile-title" className="text-lg font-bold text-slate-900">
                Chỉnh sửa hồ sơ
              </h3>

              <button
                type="button"
                onClick={closeEditModal}
                disabled={isSubmitting}
                aria-label="Đóng"
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 disabled:opacity-50"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="firstName"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Tên
                </label>
                <input
                  id="firstName"
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      firstName: event.target.value,
                    })
                  }
                  className="w-full text-slate-900 bg-white rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div>
                <label
                  htmlFor="lastName"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Họ
                </label>
                <input
                  id="lastName"
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      lastName: event.target.value,
                    })
                  }
                  className="w-full text-slate-900 bg-white rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div>
                <label
                  htmlFor="dateOfBirth"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Ngày sinh
                </label>
                <input
                  id="dateOfBirth"
                  type="date"
                  required
                  value={formData.dateOfBirth}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      dateOfBirth: event.target.value,
                    })
                  }
                  className="w-full text-slate-900 bg-white rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              {error && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeEditModal}
                  disabled={isSubmitting}
                  className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  Hủy
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Đang lưu..." : "Lưu thay đổi"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isAvatarModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="avatar-modal-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <h3 id="avatar-modal-title" className="text-lg font-bold text-slate-900">
                Đổi ảnh đại diện
              </h3>

              <button
                type="button"
                disabled={isUploading}
                onClick={() => setIsAvatarModalOpen(false)}
                aria-label="Đóng"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex flex-col items-center gap-4">
              <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-slate-50">
                {avatarPreview ? (
                  <img
                    src={avatarPreview}
                    alt="Avatar preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <ImagePlus size={36} className="text-slate-400" />
                )}
              </div>

              <label className="w-full cursor-pointer rounded-lg border border-dashed border-slate-300 p-4 text-center transition hover:border-emerald-500 hover:bg-emerald-50">
                <ImagePlus size={22} className="mx-auto mb-2 text-emerald-600" />

                <span className="block text-sm font-medium text-slate-700">
                  Chọn ảnh từ thiết bị
                </span>

                <span className="mt-1 block text-xs text-slate-500">
                  JPG, JPEG, PNG, WEBP · Tối đa 5 MB
                </span>

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleAvatarChange}
                  disabled={isUploading}
                  className="hidden"
                />
              </label>
            </div>

            {avatarError && (
              <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                {avatarError}
              </p>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={isUploading}
                onClick={() => setIsAvatarModalOpen(false)}
                className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                Hủy
              </button>

              <button
                type="button"
                disabled={!selectedAvatar || isUploading}
                onClick={handleAvatarUpload}
                className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isUploading ? "Đang tải lên..." : "Tải ảnh lên"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
