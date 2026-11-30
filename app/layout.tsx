import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Cedar Hills Ward Meetings",
    template: "%s | Cedar Hills Ward",
  },
  description: "Plan and review sacrament meeting programs for Cedar Hills Ward.",
  metadataBase: new URL("https://sacrament-meetings-brown-seven.vercel.app"),
  openGraph: {
    title: "Cedar Hills Ward Meetings",
    description: "Plan and review sacrament meeting programs for Cedar Hills Ward.",
    siteName: "Cedar Hills Ward Meetings",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
