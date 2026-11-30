import Link from "next/link";
import SignOutButton from "@/components/SignOutButton";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-6xl px-6">
      <div className="flex items-center justify-between border-b border-slate-200 py-5">
        <Link href="/meetings" className="text-sm font-semibold text-blue-700 hover:underline">
          &larr; Back to all meetings
        </Link>
        <SignOutButton />
      </div>
      {children}
    </div>
  );
}
