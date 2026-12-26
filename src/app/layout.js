import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://portfolio-jesr.vercel.app"),
  title: "Somesh Pandey — Full-Stack & AI Engineer",
  description:
    "Full-stack software engineer building real-time communication apps, multi-surface web platforms, and AI-powered automation workflows.",
  keywords: [
    "Somesh Pandey",
    "Full Stack Developer",
    "Software Engineer",
    "React",
    "Next.js",
    "Node.js",
    "Socket.io",
    "PostgreSQL",
    "MongoDB",
    "AI Engineer",
  ],
  authors: [{ name: "Somesh Pandey" }],
  openGraph: {
    title: "Somesh Pandey — Full-Stack & AI Engineer",
    description:
      "Selected engineering work: Landlogy, Whispr, Campus Complaint Management System, and WhatsApp Agent.",
    url: "https://portfolio-jesr.vercel.app",
    siteName: "Somesh Pandey",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Somesh Pandey — Full-Stack & AI Engineer",
    description:
      "Full-stack & AI engineer crafting real-time apps, platforms, and automation systems.",
    creator: "@Hey_Somesh",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="antialiased bg-[#09090b] text-zinc-100 selection:bg-emerald-500/30 selection:text-zinc-100">
        {children}
      </body>
    </html>
  );
}
