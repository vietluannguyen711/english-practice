import { BookOpen } from "lucide-react";
import Link from "next/link";

export default function Logo() {
  return (
    <>
      <Link href="/" className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm shadow-emerald-700/20">
          <BookOpen size={23} />
        </span>
        <span>
          <span className="block text-base font-bold tracking-tight text-slate-900">
            English Practice
          </span>
          <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Learn every day
          </span>
        </span>
      </Link>
    </>
  );
}
