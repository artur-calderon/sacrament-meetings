import type { Metadata } from "next";
import Link from "next/link";
import { auth } from "@/auth";
import MeetingCard from "@/components/MeetingCard";
import SignOutButton from "@/components/SignOutButton";
import { MeetingSearch } from "@/components/MeetingSearch";
import { Pagination } from "@/components/Pagination";
import { getMeetings, getMeetingsTotalPages } from "@/lib/meetings-db";

interface MeetingsPageProps {
  searchParams?: Promise<{ query?: string; page?: string }>;
}

export const metadata: Metadata = {
  title: "Sacrament Meetings",
  description: "Search and browse current and past sacrament meeting programs for Cedar Hills Ward.",
};

export const instant = false;

export default async function MeetingsPage({ searchParams }: MeetingsPageProps) {
  const session = await auth();
  const isLoggedIn = !!session?.user;
  const params = await searchParams;
  const query = params?.query ?? "";
  const currentPage = Number(params?.page) || 1;
  const [meetings, totalPages] = await Promise.all([
    getMeetings(query, currentPage),
    getMeetingsTotalPages(query),
  ]);

  return (
    <main className="py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Meeting library</p>
          <h1 className="mt-2 text-4xl font-bold text-slate-900">Sacrament meetings</h1>
          <p className="mt-3 max-w-2xl text-slate-600">Review current and past meeting programs for Cedar Hills Ward.</p>
        </div>
        {isLoggedIn ? (
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm text-slate-600">Signed in as {session.user?.name}</p>
            <Link href="/meetings/new" className="rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800">
              New meeting
            </Link>
            <SignOutButton />
          </div>
        ) : (
          <Link href="/login" className="rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800">
            Bishopric sign in
          </Link>
        )}
      </div>
      <MeetingSearch />
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {meetings.map((meeting) => <MeetingCard key={meeting.id} meeting={meeting} isLoggedIn={isLoggedIn} />)}
      </div>
      <Pagination totalPages={totalPages} />
    </main>
  );
}
