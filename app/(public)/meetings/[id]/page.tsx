import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import MeetingDetail from "@/components/MeetingDetail";
import { getMeetingById } from "@/lib/meetings-db";

interface MeetingPageProps {
  params: Promise<{ id: string }>;
}

export const instant = false;

export async function generateMetadata({ params }: MeetingPageProps): Promise<Metadata> {
  const { id } = await params;
  const meeting = await getMeetingById(Number(id));

  if (!meeting) {
    return {
      title: "Meeting Not Found",
      description: "The requested sacrament meeting could not be found.",
    };
  }

  const formattedDate = new Intl.DateTimeFormat("en-US", { dateStyle: "long" }).format(new Date(`${meeting.date}T12:00:00`));
  const title = `Sacrament Meeting - ${formattedDate}`;
  const description = `Sacrament meeting program for ${formattedDate}. Presiding: ${meeting.presiding}. Conducting: ${meeting.conducting}.`;

  return {
    title: title,
    description: description,
    openGraph: {
      title: title,
      description: description,
      images: ["/ward.jpg"],
    },
  };
}

export default async function MeetingPage({ params }: MeetingPageProps) {
  const { id } = await params;
  const meeting = await getMeetingById(Number(id));

  if (!meeting) {
    notFound();
  }

  return (
    <main className="py-10">
      <Link href="/meetings" className="mb-6 inline-block text-sm font-semibold text-blue-700 hover:underline">
        &larr; Back to all meetings
      </Link>
      <MeetingDetail meeting={meeting} />
    </main>
  );
}
