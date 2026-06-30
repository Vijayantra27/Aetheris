import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "AI Mentor Classroom",
  description: "Your Personal AI Teacher",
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