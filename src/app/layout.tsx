import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Summarist | Read or Listen to Book Summaries",
  description:
    "Gain more knowledge in less time with Summarist. Discover book summaries, listen to briefcasts, and build better reading habits.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
