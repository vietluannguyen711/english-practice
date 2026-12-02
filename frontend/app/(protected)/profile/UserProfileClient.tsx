import { UserProfile } from "@/types";
import { CalendarDays, Mail, ShieldCheck, UserRound } from "lucide-react";

interface UserProfileClientProps {
  user: UserProfile;
}

export default function UserProfileClient({ user }: UserProfileClientProps) {
  const fullName = `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim();

  const initials = [user.firstName, user.lastName]
    .filter(Boolean)
    .map((name) => name!.charAt(0).toUpperCase())
    .join("");

  const formatDate = (date?: string | null) => {
    if (!date) return "Chưa cập nhật";

    const parts = date.split("-");
    if (parts.length !== 3) return date;

    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  };

  const profileItems = [
    {
      label: "Tên",
      value: user.firstName || "Chưa cập nhật",
      icon: UserRound,
    },
    {
      label: "Họ",
      value: user.lastName || "Chưa cập nhật",
      icon: UserRound,
    },
    {
      label: "Địa chỉ Email",
      value: user.email,
      icon: Mail,
    },
    {
      label: "Ngày sinh",
      value: formatDate(user.dateOfBirth),
      icon: CalendarDays,
    },
    {
      label: "Vai trò",
      value: user.role,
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
            <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-emerald-50 text-2xl font-bold text-emerald-700 shadow-sm sm:h-28 sm:w-28">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={fullName || "Avatar"}
                  className="h-full w-full object-cover"
                />
              ) : (
                initials || "?"
              )}
            </div>

            <div className="min-w-0 pb-1">
              <h3 className="truncate text-xl font-bold text-slate-900 sm:text-2xl">
                {fullName || "Chưa cập nhật"}
              </h3>
              <p className="mt-1 break-all text-sm text-slate-500">{user.email}</p>
            </div>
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
    </div>
  );
}
