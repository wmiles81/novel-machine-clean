import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Novel Machine",
  description:
    "A generic, theme-customizable novel-writing machine. Pick your world; the system adapts.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
