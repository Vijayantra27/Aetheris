import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Mentor",
  description: "Your Personal AI Teacher",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}